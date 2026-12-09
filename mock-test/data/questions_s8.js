/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 8 (351–400)
 * Trilingual (UZ / RU / EN) • Spoiler-Free Tasks & Explicit Sort Requirements
 */
(function (root) {
  const list = [
  {
    "id": 351,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Dublikatsiz Birlashtirish (LHR va MAN Turlari)",
    "story": "Mock Q8 asosi: `UNION` ikkita natijani birlashtirib, takrorlanuvchi qatorlarni avtomatik olib tashlaydi.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ikki to'plam natijalarini takrorlanishlarsiz bitta ro'yxatga birlashtiring. Chiqish ustunlari: `type_code`. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT type_code FROM aircraft WHERE home_base = 'LHR' UNION SELECT type_code FROM aircraft WHERE home_base = 'MAN' ORDER BY type_code",
    "hint": "`SELECT type_code FROM aircraft WHERE home_base = 'LHR' UNION SELECT ...`.",
    "tags": [
      "UNION",
      "SET_OPS",
      "MOCK_Q8"
    ],
    "solutions": [
      "SELECT type_code FROM aircraft WHERE home_base = 'LHR' UNION SELECT type_code FROM aircraft WHERE home_base = 'MAN' ORDER BY type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ikki to'plam natijalarini takrorlanishlarsiz bitta ro'yxatga birlashtiring. Chiqish ustunlari: `type_code`. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`SELECT type_code FROM aircraft WHERE home_base = 'LHR' UNION SELECT ...`.",
    "titleEn": "without duplicates combining (LHR and MAN type)",
    "titleRu": "основы: без дубликатов объединение (LHR и MAN тип)",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN', combine both result sets removing duplicates. Output columns: `type_code`. Sort results by `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN', объедините оба результата без дубликатов. Выведите столбцы: `type_code`. Отсортируйте результат по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`SELECT type_code FROM aircraft WHERE home_base = 'LHR' UNION SELECT ...`.",
    "hintRu": "`SELECT type_code FROM aircraft WHERE home_base = 'LHR' UNION SELECT ...`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 352,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Dublikatlarni Saqlab Birlashtirish",
    "story": "`UNION ALL` dublikatlarni o'chirmaydi va shuning uchun tezroq ishlaydi (ayniqsa har bir tarmoqda alohida teg bo'lganda!).",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('LHR', 'MAN' teglari bilan) ikki to'plam natijalarini takroriy qatorlarni o'chirmasdan bitta ro'yxatga birlashtiring. Chiqish ustunlari: `type_code`, toifa yorlig'i (`base`). Natijani `base` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT DISTINCT type_code, 'LHR' AS base FROM aircraft WHERE home_base = 'LHR' UNION ALL SELECT DISTINCT type_code, 'MAN' AS base FROM aircraft WHERE home_base = 'MAN' ORDER BY base, type_code",
    "hint": "`UNION ALL` ikkala tarmoqni barcha qatorlari bilan birga saqlaydi.",
    "tags": [
      "UNION_ALL",
      "SET_OPS",
      "MOCK_Q8"
    ],
    "solutions": [
      "SELECT DISTINCT type_code, 'LHR' AS base FROM aircraft WHERE home_base = 'LHR' UNION ALL SELECT DISTINCT type_code, 'MAN' AS base FROM aircraft WHERE home_base = 'MAN' ORDER BY base, type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('LHR', 'MAN' teglari bilan) ikki to'plam natijalarini takroriy qatorlarni o'chirmasdan bitta ro'yxatga birlashtiring. Chiqish ustunlari: `type_code`, toifa yorlig'i (`base`). Natijani `base` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`UNION ALL` ikkala tarmoqni barcha qatorlari bilan birga saqlaydi.",
    "titleEn": "duplicates keep combining",
    "titleRu": "дубликаты сохранить объединение",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN' with category labels ('LHR', 'MAN'), combine both result sets keeping all duplicates. Output columns: `type_code`, branch label (`base`). Sort results by `base` (ascending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN' с метками ('LHR', 'MAN'), объедините оба результата с сохранением дубликатов. Выведите столбцы: `type_code`, метка ветки (`base`). Отсортируйте результат по `base` (по возрастанию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`UNION ALL` both branch all rows with together saqlaydi.",
    "hintRu": "`UNION ALL` оба ветка все строки с вместе saqlaydi.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 353,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Asosi: Ikkala Bazada Ham Bor Samolyot Turlari",
    "story": "Mock Q8 ning 1-qismi: ham `'LHR'` da, ham `'MAN'` da uchraydigan `type_code` larni topamiz!",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `type_code`. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN' ORDER BY type_code",
    "hint": "`SELECT type_code ... WHERE home_base = 'LHR' INTERSECT SELECT type_code ... WHERE home_base = 'MAN'`.",
    "tags": [
      "INTERSECT",
      "SET_OPS",
      "MOCK_Q8"
    ],
    "solutions": [
      "SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN' ORDER BY type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `type_code`. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`SELECT type_code ... WHERE home_base = 'LHR' INTERSECT SELECT type_code ... WHERE home_base = 'MAN'`.",
    "titleEn": "basics: both base also present aircraft type",
    "titleRu": "основы: оба база также есть самолёты тип",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN', find items present in both sets simultaneously. Output columns: `type_code`. Sort results by `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN', найдите общие элементы, присутствующие в обоих наборах. Выведите столбцы: `type_code`. Отсортируйте результат по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`SELECT type_code ... WHERE home_base = 'LHR' INTERSECT SELECT type_code ... WHERE home_base = 'MAN'`.",
    "hintRu": "`SELECT type_code ... WHERE home_base = 'LHR' INTERSECT SELECT type_code ... WHERE home_base = 'MAN'`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 354,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Asosi: Faqat LHR Da Bor, MAN Da Yo'q Turlar",
    "story": "Mock Q8 ning 2-qismi: birinchi to'plamdan ikkinchisini ayirish (`EXCEPT`).",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `type_code`. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN' ORDER BY type_code",
    "hint": "`LHR` so'rovidan `MAN` so'rovini `EXCEPT` qiling.",
    "tags": [
      "EXCEPT",
      "SET_OPS",
      "MOCK_Q8"
    ],
    "solutions": [
      "SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN' ORDER BY type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `type_code`. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`LHR` so'rovidan `MAN` so'rovini `EXCEPT` qiling.",
    "titleEn": "basics: only LHR in present, MAN in absent type",
    "titleRu": "основы: только LHR в есть, MAN в нет тип",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN', find items present in the first set but absent from the second. Output columns: `type_code`. Sort results by `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN', найдите элементы из первого набора, отсутствующие во втором. Выведите столбцы: `type_code`. Отсортируйте результат по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`LHR` query `MAN` query `EXCEPT` do / make.",
    "hintRu": "`LHR` запрос `MAN` запрос `EXCEPT` сделайте.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 355,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Teskarisi: Faqat MAN Da Bor, LHR Da Yo'q Turlar",
    "story": "`A EXCEPT B` bilan `B EXCEPT A` bir xil emas! Manchesterda bor, lekin Heathrouwda yo'q tur qaysi (`B738`)?",
    "taskUz": "To'plam amallari yordamida ('MAN' va 'LHR' kesimida) birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `type_code`.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT type_code FROM aircraft WHERE home_base = 'MAN' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'LHR'",
    "hint": "Avval `'MAN'`, keyin `EXCEPT` `'LHR'`.",
    "tags": [
      "EXCEPT",
      "ORDER_MATTERS"
    ],
    "solutions": [
      "SELECT type_code FROM aircraft WHERE home_base = 'MAN' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'LHR'"
    ],
    "task": "To'plam amallari yordamida ('MAN' va 'LHR' kesimida) birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `type_code`.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "Avval `'MAN'`, keyin `EXCEPT` `'LHR'`.",
    "titleEn": "reverse: only MAN in present, LHR in absent type",
    "titleRu": "обратный: только MAN в есть, LHR в нет тип",
    "taskEn": "Using set operations comparing 'MAN' vs 'LHR', find items present in the first set but absent from the second. Output columns: `type_code`.\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "С помощью операций над множествами сравнивая 'MAN' и 'LHR', найдите элементы из первого набора, отсутствующие во втором. Выведите столбцы: `type_code`.\n\n📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "first `'MAN'`, after `EXCEPT` `'LHR'`.",
    "hintRu": "сначала `'MAN'`, после `EXCEPT` `'LHR'`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 356,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Employee Job Applicant: Ishga Olinganlar",
    "story": "Ham `employee`, ham `job_applicant` jadvalida ismi-familiyasi uchraydigan kishilar kimlar?",
    "taskUz": "To'plam amallari yordamida har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `first_name`, `last_name`. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, job_applicant`",
    "expectedSql": "SELECT first_name, last_name FROM employee INTERSECT SELECT first_name, last_name FROM job_applicant ORDER BY last_name",
    "hint": "Ikkala `SELECT` dagi ustunlar soni va turi bir xil bo'lishi shart.",
    "tags": [
      "INTERSECT",
      "EMPLOYEE",
      "APPLICANT"
    ],
    "solutions": [
      "SELECT first_name, last_name FROM employee INTERSECT SELECT first_name, last_name FROM job_applicant ORDER BY last_name"
    ],
    "task": "To'plam amallari yordamida har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `first_name`, `last_name`. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, job_applicant`",
    "explanation": "Ikkala `SELECT` dagi ustunlar soni va turi bir xil bo'lishi shart.",
    "titleEn": "Employee Job Applicant: hiredlar",
    "titleRu": "Employee Job Applicant: нанятыхlar",
    "taskEn": "Using set operations, find items present in both sets simultaneously. Output columns: `first_name`, `last_name`. Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `employee, job_applicant`",
    "taskRu": "С помощью операций над множествами, найдите общие элементы, присутствующие в обоих наборах. Выведите столбцы: `first_name`, `last_name`. Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee, job_applicant`",
    "hintEn": "both in `SELECT` columns count and type a / one same must be condition.",
    "hintRu": "оба в `SELECT` столбцы количество и тип один одинаковый должно быть условие.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 357,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Employee Job Applicant: Ishga Olinmagan Nomzodlar",
    "story": "`job_applicant` da bor, lekin `employee` da yo'q shaxslarni `EXCEPT` bilan toping.",
    "taskUz": "To'plam amallari yordamida birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `first_name`, `last_name`. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `job_applicant, employee`",
    "expectedSql": "SELECT first_name, last_name FROM job_applicant EXCEPT SELECT first_name, last_name FROM employee ORDER BY last_name",
    "hint": "`job_applicant EXCEPT employee`.",
    "tags": [
      "EXCEPT",
      "APPLICANT"
    ],
    "solutions": [
      "SELECT first_name, last_name FROM job_applicant EXCEPT SELECT first_name, last_name FROM employee ORDER BY last_name"
    ],
    "task": "To'plam amallari yordamida birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `first_name`, `last_name`. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `job_applicant, employee`",
    "explanation": "`job_applicant EXCEPT employee`.",
    "titleEn": "Employee Job Applicant: to work not included applicants",
    "titleRu": "Employee Job Applicant: на работу не включённые кандидаты",
    "taskEn": "Using set operations, find items present in the first set but absent from the second. Output columns: `first_name`, `last_name`. Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `job_applicant, employee`",
    "taskRu": "С помощью операций над множествами, найдите элементы из первого набора, отсутствующие во втором. Выведите столбцы: `first_name`, `last_name`. Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `job_applicant, employee`",
    "hintEn": "`job_applicant EXCEPT employee`.",
    "hintRu": "`job_applicant EXCEPT employee`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 358,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Employee Job Applicant: Hech Qachon Ariza Topshirmagan Xodimlar",
    "story": "Teskari savol: to'g'ridan-to'g'ri (ariza jadvalisiz) ishga olingan `employee` lar.",
    "taskUz": "To'plam amallari yordamida birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `first_name`, `last_name`. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, job_applicant`",
    "expectedSql": "SELECT first_name, last_name FROM employee EXCEPT SELECT first_name, last_name FROM job_applicant ORDER BY last_name",
    "hint": "`employee EXCEPT job_applicant`.",
    "tags": [
      "EXCEPT",
      "EMPLOYEE"
    ],
    "solutions": [
      "SELECT first_name, last_name FROM employee EXCEPT SELECT first_name, last_name FROM job_applicant ORDER BY last_name"
    ],
    "task": "To'plam amallari yordamida birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `first_name`, `last_name`. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, job_applicant`",
    "explanation": "`employee EXCEPT job_applicant`.",
    "titleEn": "Employees: Set Comparison & Combining (#358)",
    "titleRu": "Сотрудники: Сравнение и объединение множеств (#358)",
    "taskEn": "Using set operations, find items present in the first set but absent from the second. Output columns: `first_name`, `last_name`. Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `employee, job_applicant`",
    "taskRu": "С помощью операций над множествами, найдите элементы из первого набора, отсутствующие во втором. Выведите столбцы: `first_name`, `last_name`. Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee, job_applicant`",
    "hintEn": "`employee EXCEPT job_applicant`.",
    "hintRu": "`employee EXCEPT job_applicant`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 359,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Umumiy Talantlar Ro'yxati",
    "story": "`employee` va `job_applicant` dagi barcha takrorlanmas ismlar va lavozimlarni `UNION` bilan chiqaring.",
    "taskUz": "To'plam amallari yordamida ikki to'plam natijalarini takrorlanishlarsiz bitta ro'yxatga birlashtiring. Chiqish ustunlari: `first_name`, `last_name`, `job_title`. Natijani `last_name` bo'yicha o'sish, teng bo'lsa `first_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, job_applicant`",
    "expectedSql": "SELECT first_name, last_name, job_title FROM employee UNION SELECT first_name, last_name, job_title FROM job_applicant ORDER BY last_name, first_name",
    "hint": "`UNION` dublikat shaxslarni bitta qilib beradi.",
    "tags": [
      "UNION",
      "EMPLOYEE",
      "APPLICANT"
    ],
    "solutions": [
      "SELECT first_name, last_name, job_title FROM employee UNION SELECT first_name, last_name, job_title FROM job_applicant ORDER BY last_name, first_name"
    ],
    "task": "To'plam amallari yordamida ikki to'plam natijalarini takrorlanishlarsiz bitta ro'yxatga birlashtiring. Chiqish ustunlari: `first_name`, `last_name`, `job_title`. Natijani `last_name` bo'yicha o'sish, teng bo'lsa `first_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, job_applicant`",
    "explanation": "`UNION` dublikat shaxslarni bitta qilib beradi.",
    "titleEn": "Employees: Set Comparison & Combining (#359)",
    "titleRu": "Сотрудники: Сравнение и объединение множеств (#359)",
    "taskEn": "Using set operations, combine both result sets removing duplicates. Output columns: `first_name`, `last_name`, `job_title`. Sort results by `last_name` (ascending), then `first_name` (ascending).\n\n📋 **Source Table(s):** `employee, job_applicant`",
    "taskRu": "С помощью операций над множествами, объедините оба результата без дубликатов. Выведите столбцы: `first_name`, `last_name`, `job_title`. Отсортируйте результат по `last_name` (по возрастанию), затем по `first_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee, job_applicant`",
    "hintEn": "`UNION` duplicates shaxslarni one do / make give.",
    "hintRu": "`UNION` дубликаты shaxslarni один сделайте дать.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 360,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "LHR va TAS Bazalari Kesishmasi",
    "story": "Ham Londonda (`LHR`), ham Toshkentda (`TAS`) joylashgan samolyot turlari qaysilar?",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'TAS' kesimida) har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `type_code`. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'TAS' ORDER BY type_code",
    "hint": "`WHERE home_base = 'LHR' INTERSECT ... WHERE home_base = 'TAS'`.",
    "tags": [
      "INTERSECT",
      "LHR",
      "TAS"
    ],
    "solutions": [
      "SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'TAS' ORDER BY type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'TAS' kesimida) har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `type_code`. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`WHERE home_base = 'LHR' INTERSECT ... WHERE home_base = 'TAS'`.",
    "titleEn": "LHR and TAS base intersection",
    "titleRu": "LHR и TAS база пересечение",
    "taskEn": "Using set operations comparing 'LHR' vs 'TAS', find items present in both sets simultaneously. Output columns: `type_code`. Sort results by `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'TAS', найдите общие элементы, присутствующие в обоих наборах. Выведите столбцы: `type_code`. Отсортируйте результат по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`WHERE home_base = 'LHR' INTERSECT ... WHERE home_base = 'TAS'`.",
    "hintRu": "`WHERE home_base = 'LHR' INTERSECT ... WHERE home_base = 'TAS'`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 361,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "TAS Da Bor, MAN Da Yo'q Samolyot Turlari",
    "story": "Toshkent (`TAS`) bazasida bor, lekin Manchester (`MAN`) da yo'q `type_code` lar.",
    "taskUz": "To'plam amallari yordamida ('TAS' va 'MAN' kesimida) birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `type_code`. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT type_code FROM aircraft WHERE home_base = 'TAS' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN' ORDER BY type_code",
    "hint": "`TAS EXCEPT MAN`.",
    "tags": [
      "EXCEPT",
      "TAS",
      "MAN"
    ],
    "solutions": [
      "SELECT type_code FROM aircraft WHERE home_base = 'TAS' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN' ORDER BY type_code"
    ],
    "task": "To'plam amallari yordamida ('TAS' va 'MAN' kesimida) birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `type_code`. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`TAS EXCEPT MAN`.",
    "titleEn": "TAS in present, MAN in absent aircraft type",
    "titleRu": "TAS в есть, MAN в нет самолёты тип",
    "taskEn": "Using set operations comparing 'TAS' vs 'MAN', find items present in the first set but absent from the second. Output columns: `type_code`. Sort results by `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "С помощью операций над множествами сравнивая 'TAS' и 'MAN', найдите элементы из первого набора, отсутствующие во втором. Выведите столбцы: `type_code`. Отсортируйте результат по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`TAS EXCEPT MAN`.",
    "hintRu": "`TAS EXCEPT MAN`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 362,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Flotda Umuman Yo'q Samolyot Turi",
    "story": "`aircraft_type` dan `aircraft` dagi mavjud turlarni `EXCEPT` bilan ayirsak nima qoladi? (`B744`!)",
    "taskUz": "To'plam amallari yordamida birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `type_code`.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT type_code FROM aircraft_type EXCEPT SELECT type_code FROM aircraft",
    "hint": "Ikkala jadvaldan `type_code` ni tanlab `EXCEPT` qiling.",
    "tags": [
      "EXCEPT",
      "ANTI_JOIN"
    ],
    "solutions": [
      "SELECT type_code FROM aircraft_type EXCEPT SELECT type_code FROM aircraft"
    ],
    "task": "To'plam amallari yordamida birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `type_code`.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "Ikkala jadvaldan `type_code` ni tanlab `EXCEPT` qiling.",
    "titleEn": "fleet Umuman absent aircraft type",
    "titleRu": "флот Umuman нет самолёты тип",
    "taskEn": "Using set operations, find items present in the first set but absent from the second. Output columns: `type_code`.\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "С помощью операций над множествами, найдите элементы из первого набора, отсутствующие во втором. Выведите столбцы: `type_code`.\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "both table `type_code` tanlab `EXCEPT` do / make.",
    "hintRu": "оба таблица `type_code` tanlab `EXCEPT` сделайте.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 363,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Xodimi Ham, Samolyoti Ham Bor Aeroportlar",
    "story": "Qaysi aeroportlarda ham xodim (`employee.base_airport`), ham samolyot (`aircraft.home_base`) bazasi joylashgan?",
    "taskUz": "To'plam amallari yordamida har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `base_airport` (`airport_code`). Natijani `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, aircraft`",
    "expectedSql": "SELECT base_airport AS airport_code FROM employee INTERSECT SELECT home_base FROM aircraft WHERE home_base IS NOT NULL ORDER BY airport_code",
    "hint": "`ORDER BY` birinchi `SELECT` dagi ustun nomidan (`airport_code`) foydalanadi.",
    "tags": [
      "INTERSECT",
      "AIRPORT"
    ],
    "solutions": [
      "SELECT base_airport AS airport_code FROM employee INTERSECT SELECT home_base FROM aircraft WHERE home_base IS NOT NULL ORDER BY airport_code"
    ],
    "task": "To'plam amallari yordamida har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `base_airport` (`airport_code`). Natijani `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, aircraft`",
    "explanation": "`ORDER BY` birinchi `SELECT` dagi ustun nomidan (`airport_code`) foydalanadi.",
    "titleEn": "employees also, aircraft also present airports",
    "titleRu": "сотрудники также, самолёты также есть аэропорты",
    "taskEn": "Using set operations, find items present in both sets simultaneously. Output columns: `base_airport` (`airport_code`). Sort results by `airport_code` (ascending).\n\n📋 **Source Table(s):** `employee, aircraft`",
    "taskRu": "С помощью операций над множествами, найдите общие элементы, присутствующие в обоих наборах. Выведите столбцы: `base_airport` (`airport_code`). Отсортируйте результат по `airport_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee, aircraft`",
    "hintEn": "`ORDER BY` first in `SELECT` columns nomidan (`airport_code`) use.",
    "hintRu": "`ORDER BY` первый в `SELECT` столбцы nomidan (`airport_code`) использовать.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 364,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Hubdan Uchmaydigan, Faqat Qabul Qiluvchi Aeroportlar",
    "story": "`route.destination_code` da bor, lekin `route.origin_code` da yo'q (`EXCEPT`) aeroport kodlari!",
    "taskUz": "To'plam amallari yordamida birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `destination_code` (`airport_code`). Natijani `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "SELECT destination_code AS airport_code FROM route EXCEPT SELECT origin_code FROM route ORDER BY airport_code",
    "hint": "`destination_code EXCEPT origin_code`.",
    "tags": [
      "EXCEPT",
      "ROUTE"
    ],
    "solutions": [
      "SELECT destination_code AS airport_code FROM route EXCEPT SELECT origin_code FROM route ORDER BY airport_code"
    ],
    "task": "To'plam amallari yordamida birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `destination_code` (`airport_code`). Natijani `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
    "explanation": "`destination_code EXCEPT origin_code`.",
    "titleEn": "hub departed, only accepted do make airports",
    "titleRu": "хаб вылетел, только принят сделайте аэропорты",
    "taskEn": "Using set operations, find items present in the first set but absent from the second. Output columns: `destination_code` (`airport_code`). Sort results by `airport_code` (ascending).\n\n📋 **Source Table(s):** `route`",
    "taskRu": "С помощью операций над множествами, найдите элементы из первого набора, отсутствующие во втором. Выведите столбцы: `destination_code` (`airport_code`). Отсортируйте результат по `airport_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `route`",
    "hintEn": "`destination_code EXCEPT origin_code`.",
    "hintRu": "`destination_code EXCEPT origin_code`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 365,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "LHR va DXB Ga Uchadigan Umumiy Manzillar",
    "story": "Ham `'LHR'` dan, ham `'DXB'` dan to'g'ridan-to'g'ri reys boradigan umumiy manzil aeroportlari.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'DXB' kesimida) har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `destination_code`. Natijani `destination_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "SELECT destination_code FROM route WHERE origin_code = 'LHR' INTERSECT SELECT destination_code FROM route WHERE origin_code = 'DXB' ORDER BY destination_code",
    "hint": "`INTERSECT` umumiy manzillarni chiqaradi.",
    "tags": [
      "INTERSECT",
      "ROUTE"
    ],
    "solutions": [
      "SELECT destination_code FROM route WHERE origin_code = 'LHR' INTERSECT SELECT destination_code FROM route WHERE origin_code = 'DXB' ORDER BY destination_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'DXB' kesimida) har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `destination_code`. Natijani `destination_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
    "explanation": "`INTERSECT` umumiy manzillarni chiqaradi.",
    "titleEn": "LHR and DXB to departed overall destination",
    "titleRu": "LHR и DXB в вылетел общий пункт назначения",
    "taskEn": "Using set operations comparing 'LHR' vs 'DXB', find items present in both sets simultaneously. Output columns: `destination_code`. Sort results by `destination_code` (ascending).\n\n📋 **Source Table(s):** `route`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'DXB', найдите общие элементы, присутствующие в обоих наборах. Выведите столбцы: `destination_code`. Отсортируйте результат по `destination_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `route`",
    "hintEn": "`INTERSECT` overall destination display.",
    "hintRu": "`INTERSECT` общий пункт назначения вывести.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 366,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Natijasini aircraft_type Bilan JOIN Qilish",
    "story": "Mock Q8 da `INTERSECT` faqat `type_code` ni beradi; uning `model` nomini olish uchun `FROM (... INTERSECT ...) b JOIN aircraft_type t` qilamiz!",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `type_code`, `model`. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.model FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code ORDER BY t.type_code",
    "hint": "`INTERSECT` ni qavsda `FROM (...) b` qilib yozing va `JOIN aircraft_type t` ulang.",
    "tags": [
      "SUBQUERY_SET_OP",
      "JOIN",
      "MOCK_Q8"
    ],
    "solutions": [
      "SELECT t.type_code, t.model FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code ORDER BY t.type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `type_code`, `model`. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "`INTERSECT` ni qavsda `FROM (...) b` qilib yozing va `JOIN aircraft_type t` ulang.",
    "titleEn": "Aircraft: Set Comparison & Combining (#366)",
    "titleRu": "Самолёты: Сравнение и объединение множеств (#366)",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN', find items present in both sets simultaneously. Output columns: `type_code`, `model`. Sort results by `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN', найдите общие элементы, присутствующие в обоих наборах. Выведите столбцы: `type_code`, `model`. Отсортируйте результат по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "`INTERSECT` parentheses `FROM (...) b` do / make write and `JOIN aircraft_type t` join.",
    "hintRu": "`INTERSECT` скобки `FROM (...) b` сделайте написать и `JOIN aircraft_type t` соединить.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 367,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Natijasini aircraft_type Bilan JOIN Qilish",
    "story": "Endi faqat `'LHR'` da bor (`EXCEPT 'MAN'`) turlarga `aircraft_type` dan `model` qo'shing.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `type_code`, `manufacturer`, `model`. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY t.type_code",
    "hint": "`FROM (... EXCEPT ...) h JOIN aircraft_type t ON t.type_code = h.type_code`.",
    "tags": [
      "SUBQUERY_SET_OP",
      "EXCEPT",
      "MOCK_Q8"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY t.type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `type_code`, `manufacturer`, `model`. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "`FROM (... EXCEPT ...) h JOIN aircraft_type t ON t.type_code = h.type_code`.",
    "titleEn": "Aircraft: Set Comparison & Combining (#367)",
    "titleRu": "Самолёты: Сравнение и объединение множеств (#367)",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN', find items present in the first set but absent from the second. Output columns: `type_code`, `manufacturer`, `model`. Sort results by `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN', найдите элементы из первого набора, отсутствующие во втором. Выведите столбцы: `type_code`, `manufacturer`, `model`. Отсортируйте результат по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "`FROM (... EXCEPT ...) h JOIN aircraft_type t ON t.type_code = h.type_code`.",
    "hintRu": "`FROM (... EXCEPT ...) h JOIN aircraft_type t ON t.type_code = h.type_code`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 368,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Labeli: 'A320 (A320-200)' Formatida type_label",
    "story": "`t.type_code || ' (' || t.model || ')' AS type_label` ifodasini `UNION ALL` ichida sinaymiz.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), `'BOTH BASES'` (`basing`). Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code ORDER BY t.type_code",
    "hint": "`t.type_code || ' (' || t.model || ')' AS type_label`.",
    "tags": [
      "STRING_FORMAT",
      "TAGGING",
      "MOCK_Q8"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code ORDER BY t.type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), `'BOTH BASES'` (`basing`). Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "`t.type_code || ' (' || t.model || ')' AS type_label`.",
    "titleEn": "Aircraft: Set Comparison & Combining (#368)",
    "titleRu": "Самолёты: Сравнение и объединение множеств (#368)",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN', find items present in both sets simultaneously. Output columns: `type_code`, `type_code` and `model` joined with parentheses (formatted as `'type_code (model)'`) (`type_label`), `'BOTH BASES'` (`basing`). Sort results by `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN', найдите общие элементы, присутствующие в обоих наборах. Выведите столбцы: `type_code`, `type_code` и в скобках `model` (в формате `'type_code (model)'`) (`type_label`), `'BOTH BASES'` (`basing`). Отсортируйте результат по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "`t.type_code || ' (' || t.model || ')' AS type_label`.",
    "hintRu": "`t.type_code || ' (' || t.model || ')' AS type_label`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 369,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Yo'nalishlar To'plamini Teglash: 'BOTH HUBS' 'TAS ONLY'",
    "story": "`'TAS'` va `'LHR'` dan uchiladigan manzil aeroportlarini solishtiramiz.",
    "taskUz": "To'plam amallari yordamida ('TAS' va 'LHR' kesimida) ('BOTH HUBS', 'TAS ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `airport_code`, `city`, toifa yorlig'i (`label`). Natijani `label` bo'yicha o'sish, teng bo'lsa `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route, airport`",
    "expectedSql": "SELECT ap.airport_code, ap.city, 'BOTH HUBS' AS label FROM (SELECT destination_code FROM route WHERE origin_code = 'TAS' INTERSECT SELECT destination_code FROM route WHERE origin_code = 'LHR') b JOIN airport ap ON ap.airport_code = b.destination_code UNION ALL SELECT ap.airport_code, ap.city, 'TAS ONLY' FROM (SELECT destination_code FROM route WHERE origin_code = 'TAS' EXCEPT SELECT destination_code FROM route WHERE origin_code = 'LHR') t JOIN airport ap ON ap.airport_code = t.destination_code ORDER BY label, airport_code",
    "hint": "Mock Q8 naqshini `route` va `airport` ga qo'llang.",
    "tags": [
      "SET_OPS",
      "UNION_ALL",
      "TAS"
    ],
    "solutions": [
      "SELECT ap.airport_code, ap.city, 'BOTH HUBS' AS label FROM (SELECT destination_code FROM route WHERE origin_code = 'TAS' INTERSECT SELECT destination_code FROM route WHERE origin_code = 'LHR') b JOIN airport ap ON ap.airport_code = b.destination_code UNION ALL SELECT ap.airport_code, ap.city, 'TAS ONLY' FROM (SELECT destination_code FROM route WHERE origin_code = 'TAS' EXCEPT SELECT destination_code FROM route WHERE origin_code = 'LHR') t JOIN airport ap ON ap.airport_code = t.destination_code ORDER BY label, airport_code"
    ],
    "task": "To'plam amallari yordamida ('TAS' va 'LHR' kesimida) ('BOTH HUBS', 'TAS ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `airport_code`, `city`, toifa yorlig'i (`label`). Natijani `label` bo'yicha o'sish, teng bo'lsa `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route, airport`",
    "explanation": "Mock Q8 naqshini `route` va `airport` ga qo'llang.",
    "titleEn": "routes set Teglash: 'BOTH hub' 'TAS ONLY'",
    "titleRu": "маршруты множество Teglash: 'BOTH хаб' 'TAS ONLY'",
    "taskEn": "Using set operations comparing 'TAS' vs 'LHR' with category labels ('BOTH HUBS', 'TAS ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `airport_code`, `city`, branch label (`label`). Sort results by `label` (ascending), then `airport_code` (ascending).\n\n📋 **Source Table(s):** `route, airport`",
    "taskRu": "С помощью операций над множествами сравнивая 'TAS' и 'LHR' с метками ('BOTH HUBS', 'TAS ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `airport_code`, `city`, метка ветки (`label`). Отсортируйте результат по `label` (по возрастанию), затем по `airport_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `route, airport`",
    "hintEn": "Mock Q8 naqshini `route` and to `airport` apply.",
    "hintRu": "Mock Q8 naqshini `route` и к `airport` применить.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 370,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Nomzodlar To'plami: 'HIRED' 'NOT HIRED'",
    "story": "Barcha `job_applicant` larni `INTERSECT` va `EXCEPT` yordamida ikki guruhga ajratamiz.",
    "taskUz": "To'plam amallari yordamida ('HIRED', 'NOT HIRED' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `first_name`, `last_name`, toifa yorlig'i (`status`). Natijani `status` bo'yicha o'sish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `job_applicant, employee`",
    "expectedSql": "SELECT first_name, last_name, 'HIRED' AS status FROM (SELECT first_name, last_name FROM job_applicant INTERSECT SELECT first_name, last_name FROM employee) h UNION ALL SELECT first_name, last_name, 'NOT HIRED' FROM (SELECT first_name, last_name FROM job_applicant EXCEPT SELECT first_name, last_name FROM employee) n ORDER BY status, last_name",
    "hint": "`INTERSECT` va `EXCEPT` ni `UNION ALL` bilan birlashtiring.",
    "tags": [
      "SET_OPS",
      "UNION_ALL",
      "APPLICANT"
    ],
    "solutions": [
      "SELECT first_name, last_name, 'HIRED' AS status FROM (SELECT first_name, last_name FROM job_applicant INTERSECT SELECT first_name, last_name FROM employee) h UNION ALL SELECT first_name, last_name, 'NOT HIRED' FROM (SELECT first_name, last_name FROM job_applicant EXCEPT SELECT first_name, last_name FROM employee) n ORDER BY status, last_name"
    ],
    "task": "To'plam amallari yordamida ('HIRED', 'NOT HIRED' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `first_name`, `last_name`, toifa yorlig'i (`status`). Natijani `status` bo'yicha o'sish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `job_applicant, employee`",
    "explanation": "`INTERSECT` va `EXCEPT` ni `UNION ALL` bilan birlashtiring.",
    "titleEn": "applicants set: 'HIRED' 'NOT HIRED'",
    "titleRu": "кандидаты множество: 'HIRED' 'NOT HIRED'",
    "taskEn": "Using set operations with category labels ('HIRED', 'NOT HIRED'), combine items common to both sets and items unique to the first set into one result. Output columns: `first_name`, `last_name`, branch label (`status`). Sort results by `status` (ascending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `job_applicant, employee`",
    "taskRu": "С помощью операций над множествами с метками ('HIRED', 'NOT HIRED'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `first_name`, `last_name`, метка ветки (`status`). Отсортируйте результат по `status` (по возрастанию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `job_applicant, employee`",
    "hintEn": "`INTERSECT` and `EXCEPT` `UNION ALL` with birlashtiring.",
    "hintRu": "`INTERSECT` и `EXCEPT` `UNION ALL` с birlashtiring.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 371,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "2025 Yanvar va Aprel Parvoz Qilgan Samolyotlar",
    "story": "Ham 2025-yil yanvarda, ham 2025-yil aprel 1–10 da `COMPLETED` parvoz qilgan samolyotlar ro'yxati (`aircraft_type` modeli bilan).",
    "taskUz": "To'plam amallari yordamida har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `registration`, `model`. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, aircraft, aircraft_type`",
    "expectedSql": "SELECT a.registration, t.model FROM (SELECT aircraft_id FROM flight WHERE status = 'COMPLETED' AND scheduled_departure >= DATE '2025-01-01' AND scheduled_departure < DATE '2025-02-01' INTERSECT SELECT aircraft_id FROM flight WHERE status = 'COMPLETED' AND scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11') f JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code ORDER BY a.registration",
    "hint": "`FROM (... INTERSECT ...) f JOIN aircraft a ... JOIN aircraft_type t`.",
    "tags": [
      "INTERSECT",
      "JOIN",
      "FLIGHT"
    ],
    "solutions": [
      "SELECT a.registration, t.model FROM (SELECT aircraft_id FROM flight WHERE status = 'COMPLETED' AND scheduled_departure >= DATE '2025-01-01' AND scheduled_departure < DATE '2025-02-01' INTERSECT SELECT aircraft_id FROM flight WHERE status = 'COMPLETED' AND scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11') f JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code ORDER BY a.registration"
    ],
    "task": "To'plam amallari yordamida har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `registration`, `model`. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, aircraft, aircraft_type`",
    "explanation": "`FROM (... INTERSECT ...) f JOIN aircraft a ... JOIN aircraft_type t`.",
    "titleEn": "2025 January and April flights do make aircraft",
    "titleRu": "2025 январь и апрель рейсы сделайте самолёты",
    "taskEn": "Using set operations, find items present in both sets simultaneously. Output columns: `registration`, `model`. Sort results by `registration` (ascending).\n\n📋 **Source Table(s):** `flight, aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами, найдите общие элементы, присутствующие в обоих наборах. Выведите столбцы: `registration`, `model`. Отсортируйте результат по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, aircraft, aircraft_type`",
    "hintEn": "`FROM (... INTERSECT ...) f JOIN aircraft a ... JOIN aircraft_type t`.",
    "hintRu": "`FROM (... INTERSECT ...) f JOIN aircraft a ... JOIN aircraft_type t`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 372,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "A-CHECK Ham, C-CHECK Ham O'tgan Samolyotlar",
    "story": "`maintenance_event` jadvaliga ko'ra ham `'A-CHECK'`, ham `'C-CHECK'` ko'rgan samolyotlar.",
    "taskUz": "To'plam amallari yordamida har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `registration`, `type_code`. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event, aircraft`",
    "expectedSql": "SELECT a.registration, a.type_code FROM (SELECT aircraft_id FROM maintenance_event WHERE event_type = 'A-CHECK' INTERSECT SELECT aircraft_id FROM maintenance_event WHERE event_type = 'C-CHECK') m JOIN aircraft a ON a.aircraft_id = m.aircraft_id ORDER BY a.registration",
    "hint": "`WHERE event_type = 'A-CHECK' INTERSECT ... WHERE event_type = 'C-CHECK'`.",
    "tags": [
      "INTERSECT",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT a.registration, a.type_code FROM (SELECT aircraft_id FROM maintenance_event WHERE event_type = 'A-CHECK' INTERSECT SELECT aircraft_id FROM maintenance_event WHERE event_type = 'C-CHECK') m JOIN aircraft a ON a.aircraft_id = m.aircraft_id ORDER BY a.registration"
    ],
    "task": "To'plam amallari yordamida har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `registration`, `type_code`. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event, aircraft`",
    "explanation": "`WHERE event_type = 'A-CHECK' INTERSECT ... WHERE event_type = 'C-CHECK'`.",
    "titleEn": "A-CHECK also, C-CHECK also passed aircraft",
    "titleRu": "A-CHECK также, C-CHECK также пройти самолёты",
    "taskEn": "Using set operations, find items present in both sets simultaneously. Output columns: `registration`, `type_code`. Sort results by `registration` (ascending).\n\n📋 **Source Table(s):** `maintenance_event, aircraft`",
    "taskRu": "С помощью операций над множествами, найдите общие элементы, присутствующие в обоих наборах. Выведите столбцы: `registration`, `type_code`. Отсортируйте результат по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `maintenance_event, aircraft`",
    "hintEn": "`WHERE event_type = 'A-CHECK' INTERSECT ... WHERE event_type = 'C-CHECK'`.",
    "hintRu": "`WHERE event_type = 'A-CHECK' INTERSECT ... WHERE event_type = 'C-CHECK'`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 373,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "AOG Bo'lgan, Lekin B-CHECK Ko'rmagan Samolyotlar",
    "story": "`'AOG'` hodisasiga tushgan, lekin `'B-CHECK'` dan o'tmagan samolyotlar.",
    "taskUz": "To'plam amallari yordamida ('AOG' kesimida) birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `registration`, `home_base`. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event, aircraft`",
    "expectedSql": "SELECT a.registration, a.home_base FROM (SELECT aircraft_id FROM maintenance_event WHERE event_type = 'AOG' EXCEPT SELECT aircraft_id FROM maintenance_event WHERE event_type = 'B-CHECK') m JOIN aircraft a ON a.aircraft_id = m.aircraft_id ORDER BY a.registration",
    "hint": "`event_type = 'AOG' EXCEPT ... event_type = 'B-CHECK'`.",
    "tags": [
      "EXCEPT",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT a.registration, a.home_base FROM (SELECT aircraft_id FROM maintenance_event WHERE event_type = 'AOG' EXCEPT SELECT aircraft_id FROM maintenance_event WHERE event_type = 'B-CHECK') m JOIN aircraft a ON a.aircraft_id = m.aircraft_id ORDER BY a.registration"
    ],
    "task": "To'plam amallari yordamida ('AOG' kesimida) birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `registration`, `home_base`. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event, aircraft`",
    "explanation": "`event_type = 'AOG' EXCEPT ... event_type = 'B-CHECK'`.",
    "titleEn": "AOG with matching, but B-CHECK inspect aircraft",
    "titleRu": "AOG с, но B-CHECK просмотреть самолёты",
    "taskEn": "Using set operations comparing 'AOG', find items present in the first set but absent from the second. Output columns: `registration`, `home_base`. Sort results by `registration` (ascending).\n\n📋 **Source Table(s):** `maintenance_event, aircraft`",
    "taskRu": "С помощью операций над множествами сравнивая 'AOG', найдите элементы из первого набора, отсутствующие во втором. Выведите столбцы: `registration`, `home_base`. Отсортируйте результат по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `maintenance_event, aircraft`",
    "hintEn": "`event_type = 'AOG' EXCEPT ... event_type = 'B-CHECK'`.",
    "hintRu": "`event_type = 'AOG' EXCEPT ... event_type = 'B-CHECK'`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 374,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Uch Ta Tarmoqni Bilan Birlashtirish (LHR MAN)",
    "story": "Faqat `'BOTH BASES'` va `'HEATHROW ONLY'` emas, uchinchi toifa `'MANCHESTER ONLY'` (`MAN EXCEPT LHR`) ni ham qo'shamiz!",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY', 'MANCHESTER ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'MANCHESTER ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'MAN' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'LHR') m JOIN aircraft_type t ON t.type_code = m.type_code ORDER BY basing, type_code",
    "hint": "3 ta tarmoq: `LHR INTERSECT MAN`, `LHR EXCEPT MAN`, `MAN EXCEPT LHR`.",
    "tags": [
      "MOCK_Q8_DRILL",
      "UNION_ALL_3"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'MANCHESTER ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'MAN' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'LHR') m JOIN aircraft_type t ON t.type_code = m.type_code ORDER BY basing, type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY', 'MANCHESTER ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "3 ta tarmoq: `LHR INTERSECT MAN`, `LHR EXCEPT MAN`, `MAN EXCEPT LHR`.",
    "titleEn": "Aircraft: Set Comparison & Combining (#374)",
    "titleRu": "Самолёты: Сравнение и объединение множеств (#374)",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN' with category labels ('BOTH BASES', 'HEATHROW ONLY', 'MANCHESTER ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `type_code`, `type_code` and `model` joined with parentheses (formatted as `'type_code (model)'`) (`type_label`), branch label (`basing`). Sort results by `basing` (ascending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN' с метками ('BOTH BASES', 'HEATHROW ONLY', 'MANCHESTER ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `type_code`, `type_code` и в скобках `model` (в формате `'type_code (model)'`) (`type_label`), метка ветки (`basing`). Отсортируйте результат по `basing` (по возрастанию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "3 ta branch: `LHR INTERSECT MAN`, `LHR EXCEPT MAN`, `MAN EXCEPT LHR`.",
    "hintRu": "3 ta ветка: `LHR INTERSECT MAN`, `LHR EXCEPT MAN`, `MAN EXCEPT LHR`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 375,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "LHR va LGW Bazalari Kesishmasi va Farqi",
    "story": "Londonning ikkita aeroporti: Heathrow (`LHR`) va Gatwick (`LGW`) dagi samolyot turlarini solishtiring.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'LGW' kesimida) ('BOTH LONDON', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH LONDON' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'LGW') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'LGW') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code",
    "hint": "`MAN` o'rniga `LGW` qo'ying.",
    "tags": [
      "MOCK_Q8_DRILL",
      "LHR",
      "LGW"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH LONDON' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'LGW') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'LGW') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'LGW' kesimida) ('BOTH LONDON', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "`MAN` o'rniga `LGW` qo'ying.",
    "titleEn": "LHR and LGW base intersection and difference",
    "titleRu": "LHR и LGW база пересечение и различие",
    "taskEn": "Using set operations comparing 'LHR' vs 'LGW' with category labels ('BOTH LONDON', 'HEATHROW ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `type_code`, `type_code` and `model` joined with parentheses (formatted as `'type_code (model)'`) (`type_label`), branch label (`basing`). Sort results by `basing` (ascending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'LGW' с метками ('BOTH LONDON', 'HEATHROW ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `type_code`, `type_code` и в скобках `model` (в формате `'type_code (model)'`) (`type_label`), метка ветки (`basing`). Отсортируйте результат по `basing` (по возрастанию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "`MAN` instead of `LGW` place / put.",
    "hintRu": "`MAN` вместо `LGW` поставьте.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 376,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "WEB va MOBILE Bron Qilgan Yo'lovchilar",
    "story": "Ham `WEB`, ham `MOBILE` orqali bron qilgan mijozlarni `INTERSECT` bilan toping (yoki `WEB` da bor, `PHONE` da yo'qlar!).",
    "taskUz": "To'plam amallari yordamida ('WEB' kesimida) birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `passenger_id`, `first_name`, `last_name`. Natijani `passenger_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `booking, passenger`",
    "expectedSql": "SELECT p.passenger_id, p.first_name, p.last_name FROM (SELECT passenger_id FROM booking WHERE channel = 'WEB' EXCEPT SELECT passenger_id FROM booking WHERE channel = 'AGENT') x JOIN passenger p ON p.passenger_id = x.passenger_id ORDER BY p.passenger_id LIMIT 15",
    "hint": "`WHERE channel = 'WEB' EXCEPT ... WHERE channel = 'AGENT'`.",
    "tags": [
      "EXCEPT",
      "BOOKING"
    ],
    "solutions": [
      "SELECT p.passenger_id, p.first_name, p.last_name FROM (SELECT passenger_id FROM booking WHERE channel = 'WEB' EXCEPT SELECT passenger_id FROM booking WHERE channel = 'AGENT') x JOIN passenger p ON p.passenger_id = x.passenger_id ORDER BY p.passenger_id LIMIT 15"
    ],
    "task": "To'plam amallari yordamida ('WEB' kesimida) birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `passenger_id`, `first_name`, `last_name`. Natijani `passenger_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `booking, passenger`",
    "explanation": "`WHERE channel = 'WEB' EXCEPT ... WHERE channel = 'AGENT'`.",
    "titleEn": "WEB and MOBILE bookings do make passengers",
    "titleRu": "WEB и MOBILE бронирования сделайте пассажиры",
    "taskEn": "Using set operations comparing 'WEB', find items present in the first set but absent from the second. Output columns: `passenger_id`, `first_name`, `last_name`. Sort results by `passenger_id` (ascending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `booking, passenger`",
    "taskRu": "С помощью операций над множествами сравнивая 'WEB', найдите элементы из первого набора, отсутствующие во втором. Выведите столбцы: `passenger_id`, `first_name`, `last_name`. Отсортируйте результат по `passenger_id` (по возрастанию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `booking, passenger`",
    "hintEn": "`WHERE channel = 'WEB' EXCEPT ... WHERE channel = 'AGENT'`.",
    "hintRu": "`WHERE channel = 'WEB' EXCEPT ... WHERE channel = 'AGENT'`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 377,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Yil Bo'yicha Umumiy Statistika Qatori",
    "story": "`UNION ALL` yordamida detallar qatori ostiga `'TOTAL'` umumiy qatorini qo'shing.",
    "taskUz": "To'plam amallari yordamida ikki to'plam natijalarini takroriy qatorlarni o'chirmasdan bitta ro'yxatga birlashtiring. Chiqish ustunlari: `manufacturer`, jami yozuvlar soni (`type_cnt`).\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "expectedSql": "SELECT manufacturer, COUNT(*) AS type_cnt FROM aircraft_type GROUP BY manufacturer UNION ALL SELECT 'TOTAL', COUNT(*) FROM aircraft_type",
    "hint": "`UNION ALL` ostiga bitta umumiy agregat `SELECT` ulang.",
    "tags": [
      "UNION_ALL",
      "SUMMARY"
    ],
    "solutions": [
      "SELECT manufacturer, COUNT(*) AS type_cnt FROM aircraft_type GROUP BY manufacturer UNION ALL SELECT 'TOTAL', COUNT(*) FROM aircraft_type"
    ],
    "task": "To'plam amallari yordamida ikki to'plam natijalarini takroriy qatorlarni o'chirmasdan bitta ro'yxatga birlashtiring. Chiqish ustunlari: `manufacturer`, jami yozuvlar soni (`type_cnt`).\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "explanation": "`UNION ALL` ostiga bitta umumiy agregat `SELECT` ulang.",
    "titleEn": "with year by overall statistics rows",
    "titleRu": "с год по общий статистика строки",
    "taskEn": "Using set operations, combine both result sets keeping all duplicates. Output columns: `manufacturer`, total row count (`type_cnt`).\n\n📋 **Source Table(s):** `aircraft_type`",
    "taskRu": "С помощью операций над множествами, объедините оба результата с сохранением дубликатов. Выведите столбцы: `manufacturer`, общее число строк (`type_cnt`).\n\n📋 **Исходные таблицы:** `aircraft_type`",
    "hintEn": "`UNION ALL` under one overall agregat `SELECT` join.",
    "hintRu": "`UNION ALL` под один общий agregat `SELECT` соединить.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 378,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "To'plam Amallari Ustuvorligi: Avval Bajariladi!",
    "story": "SQL standartida `INTERSECT` har doim `UNION` va `EXCEPT` dan oldin bajariladi, lekin qavs qo'yish o'qilishini osonlashtiradi.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'LGW' va 'TAS' kesimida) har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `type_code`. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "(SELECT type_code FROM aircraft WHERE home_base = 'LHR' UNION SELECT type_code FROM aircraft WHERE home_base = 'LGW') INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'TAS' ORDER BY type_code",
    "hint": "Qavs ichidagi `UNION` dan keyin `TAS` bilan `INTERSECT` qiling.",
    "tags": [
      "PRECEDENCE",
      "INTERSECT",
      "UNION"
    ],
    "solutions": [
      "(SELECT type_code FROM aircraft WHERE home_base = 'LHR' UNION SELECT type_code FROM aircraft WHERE home_base = 'LGW') INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'TAS' ORDER BY type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'LGW' va 'TAS' kesimida) har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `type_code`. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "Qavs ichidagi `UNION` dan keyin `TAS` bilan `INTERSECT` qiling.",
    "titleEn": "set operations Ustuvorligi: first execute!",
    "titleRu": "операции над множествами Ustuvorligi: сначала выполнить!",
    "taskEn": "Using set operations comparing 'LHR' vs 'LGW' vs 'TAS', find items present in both sets simultaneously. Output columns: `type_code`. Sort results by `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'LGW' и 'TAS', найдите общие элементы, присутствующие в обоих наборах. Выведите столбцы: `type_code`. Отсортируйте результат по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "parentheses inside from `UNION` after `TAS` with `INTERSECT` do / make.",
    "hintRu": "скобки внутри из `UNION` после `TAS` с `INTERSECT` сделайте.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 379,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "4-Hubdan Ikkisida (LHR TAS) Mavjud Lavozimlar",
    "story": "Xodimlarning `job_title` larini `LHR` va `TAS` o'rtasida `INTERSECT` va `EXCEPT` bilan solishtiring.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'TAS' kesimida) ('BOTH', 'LHR ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `job_title`, toifa yorlig'i (`presence`). Natijani `presence` bo'yicha o'sish, teng bo'lsa `job_title` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT job_title, 'BOTH' AS presence FROM (SELECT job_title FROM employee WHERE base_airport = 'LHR' INTERSECT SELECT job_title FROM employee WHERE base_airport = 'TAS') b UNION ALL SELECT job_title, 'LHR ONLY' FROM (SELECT job_title FROM employee WHERE base_airport = 'LHR' EXCEPT SELECT job_title FROM employee WHERE base_airport = 'TAS') l ORDER BY presence, job_title",
    "hint": "`INTERSECT` + `UNION ALL` + `EXCEPT`.",
    "tags": [
      "MOCK_Q8_DRILL",
      "EMPLOYEE"
    ],
    "solutions": [
      "SELECT job_title, 'BOTH' AS presence FROM (SELECT job_title FROM employee WHERE base_airport = 'LHR' INTERSECT SELECT job_title FROM employee WHERE base_airport = 'TAS') b UNION ALL SELECT job_title, 'LHR ONLY' FROM (SELECT job_title FROM employee WHERE base_airport = 'LHR' EXCEPT SELECT job_title FROM employee WHERE base_airport = 'TAS') l ORDER BY presence, job_title"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'TAS' kesimida) ('BOTH', 'LHR ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `job_title`, toifa yorlig'i (`presence`). Natijani `presence` bo'yicha o'sish, teng bo'lsa `job_title` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`INTERSECT` + `UNION ALL` + `EXCEPT`.",
    "titleEn": "4-Hubdan two (LHR TAS) existing job roles",
    "titleRu": "4-Hubdan два (LHR TAS) существующий должности",
    "taskEn": "Using set operations comparing 'LHR' vs 'TAS' with category labels ('BOTH', 'LHR ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `job_title`, branch label (`presence`). Sort results by `presence` (ascending), then `job_title` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'TAS' с метками ('BOTH', 'LHR ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `job_title`, метка ветки (`presence`). Отсортируйте результат по `presence` (по возрастанию), затем по `job_title` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`INTERSECT` + `UNION ALL` + `EXCEPT`.",
    "hintRu": "`INTERSECT` + `UNION ALL` + `EXCEPT`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 380,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "ACTIVE Samolyotlar Uchun LHR MAN Taqqoslashi",
    "story": "Endi `status = 'ACTIVE'` shartini qo'shib, faqat faol samolyot turlarini solishtiramiz (`MAINTENANCE` va `STORED` kirmaydi).",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Qo'shimcha shart(lar): `status` qiymati `'ACTIVE'` ga teng. Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' AND status = 'ACTIVE' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN' AND status = 'ACTIVE') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' AND status = 'ACTIVE' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN' AND status = 'ACTIVE') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code",
    "hint": "Ikkala bazadagi barcha 4 ta `SELECT` ga `AND status = 'ACTIVE'` qo'shing.",
    "tags": [
      "MOCK_Q8_DRILL",
      "ACTIVE"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' AND status = 'ACTIVE' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN' AND status = 'ACTIVE') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' AND status = 'ACTIVE' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN' AND status = 'ACTIVE') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Qo'shimcha shart(lar): `status` qiymati `'ACTIVE'` ga teng. Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "Ikkala bazadagi barcha 4 ta `SELECT` ga `AND status = 'ACTIVE'` qo'shing.",
    "titleEn": "ACTIVE aircraft for LHR MAN comparison",
    "titleRu": "ACTIVE самолёты для LHR MAN сравнение",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN' with category labels ('BOTH BASES', 'HEATHROW ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `type_code`, `type_code` and `model` joined with parentheses (formatted as `'type_code (model)'`) (`type_label`), branch label (`basing`). Extra filter(s): `status` equals `'ACTIVE'`. Sort results by `basing` (ascending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN' с метками ('BOTH BASES', 'HEATHROW ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `type_code`, `type_code` и в скобках `model` (в формате `'type_code (model)'`) (`type_label`), метка ветки (`basing`). Доп. условия: `status` равно `'ACTIVE'`. Отсортируйте результат по `basing` (по возрастанию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "both base all 4 ta to `SELECT` `AND status = 'ACTIVE'` add.",
    "hintRu": "оба база все 4 ta к `SELECT` `AND status = 'ACTIVE'` добавить.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 381,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "LHR va DXB Yo'nalishlari: Shahar Nomi Bilan Solishtirish",
    "story": "`route` dagi manzillarni `INTERSECT` va `EXCEPT` orqali ajratib, `airport` dan shahar nomini qo'shing.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'DXB' kesimida) ('BOTH HUBS', 'LHR ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `airport_code`, `city`, toifa yorlig'i (`hub_flag`). Natijani `hub_flag` bo'yicha o'sish, teng bo'lsa `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route, airport`",
    "expectedSql": "SELECT ap.airport_code, ap.city, 'BOTH HUBS' AS hub_flag FROM (SELECT destination_code FROM route WHERE origin_code = 'LHR' INTERSECT SELECT destination_code FROM route WHERE origin_code = 'DXB') b JOIN airport ap ON ap.airport_code = b.destination_code UNION ALL SELECT ap.airport_code, ap.city, 'LHR ONLY' FROM (SELECT destination_code FROM route WHERE origin_code = 'LHR' EXCEPT SELECT destination_code FROM route WHERE origin_code = 'DXB') l JOIN airport ap ON ap.airport_code = l.destination_code ORDER BY hub_flag, airport_code",
    "hint": "`route` da `INTERSECT` va `EXCEPT` + `JOIN airport`.",
    "tags": [
      "SET_OPS",
      "ROUTE"
    ],
    "solutions": [
      "SELECT ap.airport_code, ap.city, 'BOTH HUBS' AS hub_flag FROM (SELECT destination_code FROM route WHERE origin_code = 'LHR' INTERSECT SELECT destination_code FROM route WHERE origin_code = 'DXB') b JOIN airport ap ON ap.airport_code = b.destination_code UNION ALL SELECT ap.airport_code, ap.city, 'LHR ONLY' FROM (SELECT destination_code FROM route WHERE origin_code = 'LHR' EXCEPT SELECT destination_code FROM route WHERE origin_code = 'DXB') l JOIN airport ap ON ap.airport_code = l.destination_code ORDER BY hub_flag, airport_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'DXB' kesimida) ('BOTH HUBS', 'LHR ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `airport_code`, `city`, toifa yorlig'i (`hub_flag`). Natijani `hub_flag` bo'yicha o'sish, teng bo'lsa `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route, airport`",
    "explanation": "`route` da `INTERSECT` va `EXCEPT` + `JOIN airport`.",
    "titleEn": "Routes: Set Comparison & Combining (#381)",
    "titleRu": "Маршруты: Сравнение и объединение множеств (#381)",
    "taskEn": "Using set operations comparing 'LHR' vs 'DXB' with category labels ('BOTH HUBS', 'LHR ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `airport_code`, `city`, branch label (`hub_flag`). Sort results by `hub_flag` (ascending), then `airport_code` (ascending).\n\n📋 **Source Table(s):** `route, airport`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'DXB' с метками ('BOTH HUBS', 'LHR ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `airport_code`, `city`, метка ветки (`hub_flag`). Отсортируйте результат по `hub_flag` (по возрастанию), затем по `airport_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `route, airport`",
    "hintEn": "in `route` `INTERSECT` and `EXCEPT` + `JOIN airport`.",
    "hintRu": "в `route` `INTERSECT` и `EXCEPT` + `JOIN airport`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 382,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Qishki Bahorgi Kapitanlar Faolligi",
    "story": "Ham Yanvarda, ham Aprelda parvoz qilgan kapitanlar (`INTERSECT`) va faqat Yanvarda uchganlar (`EXCEPT`).",
    "taskUz": "To'plam amallari yordamida ('BOTH MONTHS', 'JAN ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `emp_id`, `last_name`, toifa yorlig'i (`period_flag`). Qo'shimcha shart(lar): 2025-yil yanvar hamda 1–14-aprel reyslaridagi kapitanlar. Natijani `period_flag` bo'yicha o'sish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, employee`",
    "expectedSql": "SELECT e.emp_id, e.last_name, 'BOTH MONTHS' AS period_flag FROM (SELECT captain_id FROM flight WHERE captain_id IS NOT NULL AND scheduled_departure >= DATE '2025-01-01' AND scheduled_departure < DATE '2025-02-01' INTERSECT SELECT captain_id FROM flight WHERE captain_id IS NOT NULL AND scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-15') b JOIN employee e ON e.emp_id = b.captain_id UNION ALL SELECT e.emp_id, e.last_name, 'JAN ONLY' FROM (SELECT captain_id FROM flight WHERE captain_id IS NOT NULL AND scheduled_departure >= DATE '2025-01-01' AND scheduled_departure < DATE '2025-02-01' EXCEPT SELECT captain_id FROM flight WHERE captain_id IS NOT NULL AND scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-15') j JOIN employee e ON e.emp_id = j.captain_id ORDER BY period_flag, last_name",
    "hint": "`captain_id` lar ustida `INTERSECT` va `EXCEPT` bajaring.",
    "tags": [
      "SET_OPS",
      "FLIGHT",
      "CAPTAIN"
    ],
    "solutions": [
      "SELECT e.emp_id, e.last_name, 'BOTH MONTHS' AS period_flag FROM (SELECT captain_id FROM flight WHERE captain_id IS NOT NULL AND scheduled_departure >= DATE '2025-01-01' AND scheduled_departure < DATE '2025-02-01' INTERSECT SELECT captain_id FROM flight WHERE captain_id IS NOT NULL AND scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-15') b JOIN employee e ON e.emp_id = b.captain_id UNION ALL SELECT e.emp_id, e.last_name, 'JAN ONLY' FROM (SELECT captain_id FROM flight WHERE captain_id IS NOT NULL AND scheduled_departure >= DATE '2025-01-01' AND scheduled_departure < DATE '2025-02-01' EXCEPT SELECT captain_id FROM flight WHERE captain_id IS NOT NULL AND scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-15') j JOIN employee e ON e.emp_id = j.captain_id ORDER BY period_flag, last_name"
    ],
    "task": "To'plam amallari yordamida ('BOTH MONTHS', 'JAN ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `emp_id`, `last_name`, toifa yorlig'i (`period_flag`). Qo'shimcha shart(lar): 2025-yil yanvar hamda 1–14-aprel reyslaridagi kapitanlar. Natijani `period_flag` bo'yicha o'sish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, employee`",
    "explanation": "`captain_id` lar ustida `INTERSECT` va `EXCEPT` bajaring.",
    "titleEn": "Qishki Bahorgi captains Faolligi",
    "titleRu": "Qishki (январь) Bahorgi (апрель) капитаны Faolligi",
    "taskEn": "Using set operations with category labels ('BOTH MONTHS', 'JAN ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `emp_id`, `last_name`, branch label (`period_flag`). Extra filter(s): captains flying in Jan 2025 vs Apr 1–14, 2025. Sort results by `period_flag` (ascending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `flight, employee`",
    "taskRu": "С помощью операций над множествами с метками ('BOTH MONTHS', 'JAN ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `emp_id`, `last_name`, метка ветки (`period_flag`). Доп. условия: капитаны рейсов в янв. 2025 и 1–14 апр. 2025. Отсортируйте результат по `period_flag` (по возрастанию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, employee`",
    "hintEn": "`captain_id` ustida `INTERSECT` and `EXCEPT` execute.",
    "hintRu": "`captain_id` ustida `INTERSECT` и `EXCEPT` выполнить.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 383,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "2018-yildan Oldingi va Keyingi Bazalardagi Turlar",
    "story": "Ham `2018` gacha, ham `2018` dan keyin yetkazib berilgan samolyot turi qaysi (`B788`)?",
    "taskUz": "To'plam amallari yordamida har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `type_code`. Qo'shimcha shart(lar): `delivery_date` qiymati `'2018-01-01'` dan katta yoki teng. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT type_code FROM aircraft WHERE delivery_date < DATE '2018-01-01' INTERSECT SELECT type_code FROM aircraft WHERE delivery_date >= DATE '2018-01-01' ORDER BY type_code",
    "hint": "Ikki davr bo'yicha `INTERSECT`.",
    "tags": [
      "INTERSECT",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT type_code FROM aircraft WHERE delivery_date < DATE '2018-01-01' INTERSECT SELECT type_code FROM aircraft WHERE delivery_date >= DATE '2018-01-01' ORDER BY type_code"
    ],
    "task": "To'plam amallari yordamida har ikkala to'plamda ham bir vaqtning o'zida mavjud umumiy qiymatlarni toping. Chiqish ustunlari: `type_code`. Qo'shimcha shart(lar): `delivery_date` qiymati `'2018-01-01'` dan katta yoki teng. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "Ikki davr bo'yicha `INTERSECT`.",
    "titleEn": "since 2018 previous and next Bazalardagi type",
    "titleRu": "с 2018 г. предыдущий и следующий Bazalardagi тип",
    "taskEn": "Using set operations, find items present in both sets simultaneously. Output columns: `type_code`. Extra filter(s): `delivery_date` on or after `'2018-01-01'`. Sort results by `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "С помощью операций над множествами, найдите общие элементы, присутствующие в обоих наборах. Выведите столбцы: `type_code`. Доп. условия: `delivery_date` не ранее `'2018-01-01'`. Отсортируйте результат по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "two davr by `INTERSECT`.",
    "hintRu": "два davr по `INTERSECT`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 384,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Farqini Ko'rish",
    "story": "`DISTINCT` ishlatmasdan `UNION` va `UNION ALL` o'rtasidagi qatorlar soni farqini sinang.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('LHR', 'MAN' teglari bilan) ikki to'plam natijalarini takroriy qatorlarni o'chirmasdan bitta ro'yxatga birlashtiring. Chiqish ustunlari: `type_code`, toifa yorlig'i (`base`). Natijani `base` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT type_code, 'LHR' AS base FROM aircraft WHERE home_base = 'LHR' UNION ALL SELECT type_code, 'MAN' AS base FROM aircraft WHERE home_base = 'MAN' ORDER BY base, type_code",
    "hint": "`UNION ALL` takrorlanishlarni ham saqlab qoladi.",
    "tags": [
      "UNION_ALL",
      "DISTINCT_VS_ALL"
    ],
    "solutions": [
      "SELECT type_code, 'LHR' AS base FROM aircraft WHERE home_base = 'LHR' UNION ALL SELECT type_code, 'MAN' AS base FROM aircraft WHERE home_base = 'MAN' ORDER BY base, type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('LHR', 'MAN' teglari bilan) ikki to'plam natijalarini takroriy qatorlarni o'chirmasdan bitta ro'yxatga birlashtiring. Chiqish ustunlari: `type_code`, toifa yorlig'i (`base`). Natijani `base` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`UNION ALL` takrorlanishlarni ham saqlab qoladi.",
    "titleEn": "with difference inspect",
    "titleRu": "с различие просмотреть",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN' with category labels ('LHR', 'MAN'), combine both result sets keeping all duplicates. Output columns: `type_code`, branch label (`base`). Sort results by `base` (ascending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN' с метками ('LHR', 'MAN'), объедините оба результата с сохранением дубликатов. Выведите столбцы: `type_code`, метка ветки (`base`). Отсортируйте результат по `base` (по возрастанию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`UNION ALL` takrorlanishlarni also keep remain.",
    "hintRu": "`UNION ALL` takrorlanishlarni также сохранить остаться.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 385,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Samolyotlar Statusi Bo'yicha",
    "story": "`MAINTENANCE` holatidagi samolyot turlaridan `STORED` holatidagi turlarni ayiring.",
    "taskUz": "To'plam amallari yordamida birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `type_code`. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT type_code FROM aircraft WHERE status = 'MAINTENANCE' EXCEPT SELECT type_code FROM aircraft WHERE status = 'STORED' ORDER BY type_code",
    "hint": "`status = 'MAINTENANCE' EXCEPT status = 'STORED'`.",
    "tags": [
      "EXCEPT",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT type_code FROM aircraft WHERE status = 'MAINTENANCE' EXCEPT SELECT type_code FROM aircraft WHERE status = 'STORED' ORDER BY type_code"
    ],
    "task": "To'plam amallari yordamida birinchi to'plamda bor, lekin ikkinchi to'plamda yo'q qiymatlarni ajrating. Chiqish ustunlari: `type_code`. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`status = 'MAINTENANCE' EXCEPT status = 'STORED'`.",
    "titleEn": "aircraft Statusi by",
    "titleRu": "самолёты Statusi по",
    "taskEn": "Using set operations, find items present in the first set but absent from the second. Output columns: `type_code`. Sort results by `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "С помощью операций над множествами, найдите элементы из первого набора, отсутствующие во втором. Выведите столбцы: `type_code`. Отсортируйте результат по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`status = 'MAINTENANCE' EXCEPT status = 'STORED'`.",
    "hintRu": "`status = 'MAINTENANCE' EXCEPT status = 'STORED'`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 386,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #1: LHR TAS Taqqoslashi",
    "story": "Mock Q8 naqshida `'LHR'` va `'TAS'` bazalarini solishtiring (`'BOTH BASES'` vs `'HEATHROW ONLY'`).",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'TAS' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'TAS') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'TAS') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code",
    "hint": "`'MAN'` o'rniga `'TAS'` yozing.",
    "tags": [
      "MOCK_Q8_DRILL",
      "TAS"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'TAS') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'TAS') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'TAS' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "`'MAN'` o'rniga `'TAS'` yozing.",
    "titleEn": "Aircraft: Set Comparison & Combining (#386)",
    "titleRu": "Самолёты: Сравнение и объединение множеств (#386)",
    "taskEn": "Using set operations comparing 'LHR' vs 'TAS' with category labels ('BOTH BASES', 'HEATHROW ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `type_code`, `type_code` and `model` joined with parentheses (formatted as `'type_code (model)'`) (`type_label`), branch label (`basing`). Sort results by `basing` (ascending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'TAS' с метками ('BOTH BASES', 'HEATHROW ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `type_code`, `type_code` и в скобках `model` (в формате `'type_code (model)'`) (`type_label`), метка ветки (`basing`). Отсортируйте результат по `basing` (по возрастанию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "`'MAN'` instead of `'TAS'` write.",
    "hintRu": "`'MAN'` вместо `'TAS'` написать.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 387,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #2: LHR EDI Taqqoslashi",
    "story": "Heathrow (`'LHR'`) va Edinburgh (`'EDI'`) bazalaridagi samolyot turlarini Mock Q8 formatida solishtiring.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'EDI' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'EDI') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'EDI') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code",
    "hint": "`'EDI'` bilan `INTERSECT` va `EXCEPT`.",
    "tags": [
      "MOCK_Q8_DRILL",
      "EDI"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'EDI') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'EDI') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'EDI' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "`'EDI'` bilan `INTERSECT` va `EXCEPT`.",
    "titleEn": "Aircraft: Set Comparison & Combining (#387)",
    "titleRu": "Самолёты: Сравнение и объединение множеств (#387)",
    "taskEn": "Using set operations comparing 'LHR' vs 'EDI' with category labels ('BOTH BASES', 'HEATHROW ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `type_code`, `type_code` and `model` joined with parentheses (formatted as `'type_code (model)'`) (`type_label`), branch label (`basing`). Sort results by `basing` (ascending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'EDI' с метками ('BOTH BASES', 'HEATHROW ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `type_code`, `type_code` и в скобках `model` (в формате `'type_code (model)'`) (`type_label`), метка ветки (`basing`). Отсортируйте результат по `basing` (по возрастанию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "`'EDI'` with `INTERSECT` and `EXCEPT`.",
    "hintRu": "`'EDI'` с `INTERSECT` и `EXCEPT`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 388,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #3: Ishlab Chiqaruvchi Ham Ko'rsatilsin",
    "story": "`type_label` da ishlab chiqaruvchi ham qatnashsin: `'A320 (Airbus A320-200)'`.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` hamda `' ('` hamda `manufacturer` hamda bo'shliq (`' '`) hamda `model` hamda `')'` qismlarini shu tartibda ketma-ket qo'shib birlashtirilgan yozuv (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.manufacturer || ' ' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.manufacturer || ' ' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code",
    "hint": "`t.manufacturer` ni matn ichiga ulang.",
    "tags": [
      "MOCK_Q8_DRILL",
      "STRING_FORMAT"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.manufacturer || ' ' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.manufacturer || ' ' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` hamda `' ('` hamda `manufacturer` hamda bo'shliq (`' '`) hamda `model` hamda `')'` qismlarini shu tartibda ketma-ket qo'shib birlashtirilgan yozuv (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "`t.manufacturer` ni matn ichiga ulang.",
    "titleEn": "Aircraft: Set Comparison & Combining (#388)",
    "titleRu": "Самолёты: Сравнение и объединение множеств (#388)",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN' with category labels ('BOTH BASES', 'HEATHROW ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `type_code`, text joining `type_code` followed by `' ('` followed by `manufacturer` followed by a space (`' '`) followed by `model` followed by `')'` (`type_label`), branch label (`basing`). Sort results by `basing` (ascending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN' с метками ('BOTH BASES', 'HEATHROW ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `type_code`, строка, соединяющая `type_code`, затем `' ('`, затем `manufacturer`, затем пробел (`' '`), затем `model`, затем `')'` (`type_label`), метка ветки (`basing`). Отсортируйте результат по `basing` (по возрастанию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "`t.manufacturer` text into join.",
    "hintRu": "`t.manufacturer` текст внутрь соединить.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 389,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #4: Hech Qaysi Bazada Bo'lmagan Tur Ham",
    "story": "3-tarmoq sifatida `aircraft_type` da bor, lekin na `LHR` da, na `MAN` da bo'lmagan (masalan `B739`, `B744`) turlarni `'NEITHER BASE'` tegida qo'shing!",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY', 'NEITHER BASE' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'NEITHER BASE' FROM (SELECT type_code FROM aircraft_type EXCEPT (SELECT type_code FROM aircraft WHERE home_base = 'LHR' UNION SELECT type_code FROM aircraft WHERE home_base = 'MAN')) n JOIN aircraft_type t ON t.type_code = n.type_code ORDER BY basing, type_code",
    "hint": "Uchinchi tarmoqda `aircraft_type EXCEPT (LHR UNION MAN)` yozing.",
    "tags": [
      "MOCK_Q8_DRILL",
      "UNION_ALL_3"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'NEITHER BASE' FROM (SELECT type_code FROM aircraft_type EXCEPT (SELECT type_code FROM aircraft WHERE home_base = 'LHR' UNION SELECT type_code FROM aircraft WHERE home_base = 'MAN')) n JOIN aircraft_type t ON t.type_code = n.type_code ORDER BY basing, type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY', 'NEITHER BASE' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "Uchinchi tarmoqda `aircraft_type EXCEPT (LHR UNION MAN)` yozing.",
    "titleEn": "Aircraft: Set Comparison & Combining (#389)",
    "titleRu": "Самолёты: Сравнение и объединение множеств (#389)",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN' with category labels ('BOTH BASES', 'HEATHROW ONLY', 'NEITHER BASE'), combine items common to both sets and items unique to the first set into one result. Output columns: `type_code`, `type_code` and `model` joined with parentheses (formatted as `'type_code (model)'`) (`type_label`), branch label (`basing`). Sort results by `basing` (ascending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN' с метками ('BOTH BASES', 'HEATHROW ONLY', 'NEITHER BASE'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `type_code`, `type_code` и в скобках `model` (в формате `'type_code (model)'`) (`type_label`), метка ветки (`basing`). Отсортируйте результат по `basing` (по возрастанию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "Uchinchi branch `aircraft_type EXCEPT (LHR UNION MAN)` write.",
    "hintRu": "Uchinchi ветка `aircraft_type EXCEPT (LHR UNION MAN)` написать.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 390,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #5: CTE Bilan LHR MAN",
    "story": "Subquery o'rniga `WITH lhr_types AS (...), man_types AS (...)` CTE laridan foydalanib Mock Q8 ni yozing.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "WITH lhr AS (SELECT type_code FROM aircraft WHERE home_base = 'LHR'), man AS (SELECT type_code FROM aircraft WHERE home_base = 'MAN') SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM lhr INTERSECT SELECT type_code FROM man) b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM lhr EXCEPT SELECT type_code FROM man) h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code",
    "hint": "`WITH lhr AS (...), man AS (...)` kodingizni yanada toza qiladi!",
    "tags": [
      "MOCK_Q8_DRILL",
      "CTE"
    ],
    "solutions": [
      "WITH lhr AS (SELECT type_code FROM aircraft WHERE home_base = 'LHR'), man AS (SELECT type_code FROM aircraft WHERE home_base = 'MAN') SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM lhr INTERSECT SELECT type_code FROM man) b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM lhr EXCEPT SELECT type_code FROM man) h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "`WITH lhr AS (...), man AS (...)` kodingizni yanada toza qiladi!",
    "titleEn": "Aircraft: Set Comparison & Combining (#390)",
    "titleRu": "Самолёты: Сравнение и объединение множеств (#390)",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN' with category labels ('BOTH BASES', 'HEATHROW ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `type_code`, `type_code` and `model` joined with parentheses (formatted as `'type_code (model)'`) (`type_label`), branch label (`basing`). Sort results by `basing` (ascending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN' с метками ('BOTH BASES', 'HEATHROW ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `type_code`, `type_code` и в скобках `model` (в формате `'type_code (model)'`) (`type_label`), метка ветки (`basing`). Отсортируйте результат по `basing` (по возрастанию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "`WITH lhr AS (...), man AS (...)` kodingizni yanada clean do / make!",
    "hintRu": "`WITH lhr AS (...), man AS (...)` kodingizni yanada чистый сделайте!",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 391,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #6: Boeing Turlari Uchun LHR MAN",
    "story": "Tashqi `JOIN` dan so'ng `WHERE t.manufacturer = 'Boeing'` filtrini har ikkala tarmoqqa qo'llang.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Qo'shimcha shart(lar): `manufacturer` qiymati `'Boeing'` ga teng. Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code WHERE t.manufacturer = 'Boeing' UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code WHERE t.manufacturer = 'Boeing' ORDER BY basing, type_code",
    "hint": "Ikkala tarmoq `WHERE t.manufacturer = 'Boeing'` bilan cheklanadi.",
    "tags": [
      "MOCK_Q8_DRILL",
      "BOEING"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code WHERE t.manufacturer = 'Boeing' UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code WHERE t.manufacturer = 'Boeing' ORDER BY basing, type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Qo'shimcha shart(lar): `manufacturer` qiymati `'Boeing'` ga teng. Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "Ikkala tarmoq `WHERE t.manufacturer = 'Boeing'` bilan cheklanadi.",
    "titleEn": "Aircraft: Set Comparison & Combining (#391)",
    "titleRu": "Самолёты: Сравнение и объединение множеств (#391)",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN' with category labels ('BOTH BASES', 'HEATHROW ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `type_code`, `type_code` and `model` joined with parentheses (formatted as `'type_code (model)'`) (`type_label`), branch label (`basing`). Extra filter(s): `manufacturer` equals `'Boeing'`. Sort results by `basing` (ascending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN' с метками ('BOTH BASES', 'HEATHROW ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `type_code`, `type_code` и в скобках `model` (в формате `'type_code (model)'`) (`type_label`), метка ветки (`basing`). Доп. условия: `manufacturer` равно `'Boeing'`. Отсортируйте результат по `basing` (по возрастанию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "both branch `WHERE t.manufacturer = 'Boeing'` with cheklanadi.",
    "hintRu": "оба ветка `WHERE t.manufacturer = 'Boeing'` с cheklanadi.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 392,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #7: 2015+ Samolyotlar Uchun LHR MAN",
    "story": "`delivery_date >= DATE '2015-01-01'` sharti bilan `LHR` va `MAN` turlarini solishtiring.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Qo'shimcha shart(lar): `delivery_date` qiymati `'2015-01-01'` dan katta yoki teng. Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' AND delivery_date >= DATE '2015-01-01' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN' AND delivery_date >= DATE '2015-01-01') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' AND delivery_date >= DATE '2015-01-01' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN' AND delivery_date >= DATE '2015-01-01') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code",
    "hint": "Sana shartini ichki `SELECT` larga qo'shing.",
    "tags": [
      "MOCK_Q8_DRILL",
      "DATE"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' AND delivery_date >= DATE '2015-01-01' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN' AND delivery_date >= DATE '2015-01-01') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' AND delivery_date >= DATE '2015-01-01' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN' AND delivery_date >= DATE '2015-01-01') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Qo'shimcha shart(lar): `delivery_date` qiymati `'2015-01-01'` dan katta yoki teng. Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "Sana shartini ichki `SELECT` larga qo'shing.",
    "titleEn": "Aircraft: Set Comparison & Combining (#392)",
    "titleRu": "Самолёты: Сравнение и объединение множеств (#392)",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN' with category labels ('BOTH BASES', 'HEATHROW ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `type_code`, `type_code` and `model` joined with parentheses (formatted as `'type_code (model)'`) (`type_label`), branch label (`basing`). Extra filter(s): `delivery_date` on or after `'2015-01-01'`. Sort results by `basing` (ascending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN' с метками ('BOTH BASES', 'HEATHROW ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `type_code`, `type_code` и в скобках `model` (в формате `'type_code (model)'`) (`type_label`), метка ветки (`basing`). Доп. условия: `delivery_date` не ранее `'2015-01-01'`. Отсортируйте результат по `basing` (по возрастанию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "count condition inner `SELECT` add.",
    "hintRu": "посчитать условие внутренний `SELECT` добавить.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 393,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #8: Barcha Turlarni Sig'imi Bilan Chiqarish",
    "story": "Mock Q8 ustunlari yoniga samolyotning umumiy sig'imini (`t.seats_economy + t.seats_business AS seats`) ham qo'shing.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), `seats_economy` va `seats_business` yig'indisi (`seats`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `seats` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, t.seats_economy + t.seats_business AS seats, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', t.seats_economy + t.seats_business, 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, seats DESC",
    "hint": "Ikkala `UNION ALL` tarmog'ida ustunlar soni (4 ta) bir xil bo'lishi shart.",
    "tags": [
      "MOCK_Q8_DRILL",
      "ARITHMETIC"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, t.seats_economy + t.seats_business AS seats, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', t.seats_economy + t.seats_business, 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, seats DESC"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), `seats_economy` va `seats_business` yig'indisi (`seats`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `seats` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "Ikkala `UNION ALL` tarmog'ida ustunlar soni (4 ta) bir xil bo'lishi shart.",
    "titleEn": "Aircraft: Set Comparison & Combining (#393)",
    "titleRu": "Самолёты: Сравнение и объединение множеств (#393)",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN' with category labels ('BOTH BASES', 'HEATHROW ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `type_code`, `type_code` and `model` joined with parentheses (formatted as `'type_code (model)'`) (`type_label`), sum of `seats_economy` and `seats_business` (`seats`), branch label (`basing`). Sort results by `basing` (ascending), then `seats` (descending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN' с метками ('BOTH BASES', 'HEATHROW ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `type_code`, `type_code` и в скобках `model` (в формате `'type_code (model)'`) (`type_label`), сумма (`seats_economy` и `seats_business`) (`seats`), метка ветки (`basing`). Отсортируйте результат по `basing` (по возрастанию), затем по `seats` (по убыванию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "both `UNION ALL` tarmog'ida columns count (4 ta) a / one same must be condition.",
    "hintRu": "оба `UNION ALL` tarmog'ida столбцы количество (4 ta) один одинаковый должно быть условие.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 394,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #9: Masofa Ustuni Bilan",
    "story": "`t.range_km` ustunini qo'shib, `basing, range_km DESC` bo'yicha saralang.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), `range_km`, toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `range_km` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, t.range_km, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', t.range_km, 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, range_km DESC",
    "hint": "Ikkala tarmoqda `t.range_km` ni 3-ustun qiling.",
    "tags": [
      "MOCK_Q8_DRILL",
      "RANGE_KM"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, t.range_km, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', t.range_km, 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, range_km DESC"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), `range_km`, toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `range_km` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "Ikkala tarmoqda `t.range_km` ni 3-ustun qiling.",
    "titleEn": "Aircraft: Set Comparison & Combining (#394)",
    "titleRu": "Самолёты: Сравнение и объединение множеств (#394)",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN' with category labels ('BOTH BASES', 'HEATHROW ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `type_code`, `type_code` and `model` joined with parentheses (formatted as `'type_code (model)'`) (`type_label`), `range_km`, branch label (`basing`). Sort results by `basing` (ascending), then `range_km` (descending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN' с метками ('BOTH BASES', 'HEATHROW ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `type_code`, `type_code` и в скобках `model` (в формате `'type_code (model)'`) (`type_label`), `range_km`, метка ветки (`basing`). Отсортируйте результат по `basing` (по возрастанию), затем по `range_km` (по убыванию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "both branch `t.range_km` 3-ustun do / make.",
    "hintRu": "оба ветка `t.range_km` 3-ustun сделайте.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 395,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #10: Teskari Saralash",
    "story": "`HEATHROW ONLY` qatorlari yuqorida chiqishi uchun `ORDER BY basing DESC, type_code ASC` yozing.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing DESC, type_code ASC",
    "hint": "`ORDER BY basing DESC, type_code ASC`.",
    "tags": [
      "MOCK_Q8_DRILL",
      "ORDER_BY"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing DESC, type_code ASC"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "`ORDER BY basing DESC, type_code ASC`.",
    "titleEn": "Aircraft: Set Comparison & Combining (#395)",
    "titleRu": "Самолёты: Сравнение и объединение множеств (#395)",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN' with category labels ('BOTH BASES', 'HEATHROW ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `type_code`, `type_code` and `model` joined with parentheses (formatted as `'type_code (model)'`) (`type_label`), branch label (`basing`). Sort results by `basing` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN' с метками ('BOTH BASES', 'HEATHROW ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `type_code`, `type_code` и в скобках `model` (в формате `'type_code (model)'`) (`type_label`), метка ветки (`basing`). Отсортируйте результат по `basing` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "`ORDER BY basing DESC, type_code ASC`.",
    "hintRu": "`ORDER BY basing DESC, type_code ASC`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 396,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #11: LHR LGW/MAN Birlashgan To'plam",
    "story": "Heathrow (`'LHR'`) turlarini `'MAN'` va `'LGW'` birlashmasi (`home_base IN ('MAN', 'LGW')`) bilan solishtiring!",
    "taskUz": "To'plam amallari yordamida ('LHR' kesimida) ('LHR AND OTHERS', 'LHR EXCLUSIVE' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'LHR AND OTHERS' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base IN ('MAN', 'LGW')) b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'LHR EXCLUSIVE' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base IN ('MAN', 'LGW')) h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code",
    "hint": "Ikkinchi to'plamda `home_base IN ('MAN', 'LGW')` ishlating.",
    "tags": [
      "MOCK_Q8_DRILL",
      "IN"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'LHR AND OTHERS' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base IN ('MAN', 'LGW')) b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'LHR EXCLUSIVE' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base IN ('MAN', 'LGW')) h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' kesimida) ('LHR AND OTHERS', 'LHR EXCLUSIVE' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "Ikkinchi to'plamda `home_base IN ('MAN', 'LGW')` ishlating.",
    "titleEn": "Aircraft: Set Comparison & Combining (#396)",
    "titleRu": "Самолёты: Сравнение и объединение множеств (#396)",
    "taskEn": "Using set operations comparing 'LHR' with category labels ('LHR AND OTHERS', 'LHR EXCLUSIVE'), combine items common to both sets and items unique to the first set into one result. Output columns: `type_code`, `type_code` and `model` joined with parentheses (formatted as `'type_code (model)'`) (`type_label`), branch label (`basing`). Sort results by `basing` (ascending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' с метками ('LHR AND OTHERS', 'LHR EXCLUSIVE'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `type_code`, `type_code` и в скобках `model` (в формате `'type_code (model)'`) (`type_label`), метка ветки (`basing`). Отсортируйте результат по `basing` (по возрастанию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "second set `home_base IN ('MAN', 'LGW')` use.",
    "hintRu": "второй множество `home_base IN ('MAN', 'LGW')` использовать.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 397,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #12: Lavozimlar To'plami (LHR TAS)",
    "story": "Xodimlarning `job_title` larini `'BOTH HUBS'` (`LHR INTERSECT TAS`) va `'HEATHROW ONLY'` (`LHR EXCEPT TAS`) qilib teglang.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'TAS' kesimida) ('BOTH HUBS', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `job_title`, toifa yorlig'i (`hub_status`). Natijani `hub_status` bo'yicha o'sish, teng bo'lsa `job_title` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT job_title, 'BOTH HUBS' AS hub_status FROM (SELECT job_title FROM employee WHERE base_airport = 'LHR' INTERSECT SELECT job_title FROM employee WHERE base_airport = 'TAS') b UNION ALL SELECT job_title, 'HEATHROW ONLY' FROM (SELECT job_title FROM employee WHERE base_airport = 'LHR' EXCEPT SELECT job_title FROM employee WHERE base_airport = 'TAS') h ORDER BY hub_status, job_title",
    "hint": "`employee` da `INTERSECT` + `UNION ALL` + `EXCEPT`.",
    "tags": [
      "MOCK_Q8_DRILL",
      "EMPLOYEE"
    ],
    "solutions": [
      "SELECT job_title, 'BOTH HUBS' AS hub_status FROM (SELECT job_title FROM employee WHERE base_airport = 'LHR' INTERSECT SELECT job_title FROM employee WHERE base_airport = 'TAS') b UNION ALL SELECT job_title, 'HEATHROW ONLY' FROM (SELECT job_title FROM employee WHERE base_airport = 'LHR' EXCEPT SELECT job_title FROM employee WHERE base_airport = 'TAS') h ORDER BY hub_status, job_title"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'TAS' kesimida) ('BOTH HUBS', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `job_title`, toifa yorlig'i (`hub_status`). Natijani `hub_status` bo'yicha o'sish, teng bo'lsa `job_title` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`employee` da `INTERSECT` + `UNION ALL` + `EXCEPT`.",
    "titleEn": "Employees: Set Comparison & Combining (#397)",
    "titleRu": "Сотрудники: Сравнение и объединение множеств (#397)",
    "taskEn": "Using set operations comparing 'LHR' vs 'TAS' with category labels ('BOTH HUBS', 'HEATHROW ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `job_title`, branch label (`hub_status`). Sort results by `hub_status` (ascending), then `job_title` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'TAS' с метками ('BOTH HUBS', 'HEATHROW ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `job_title`, метка ветки (`hub_status`). Отсортируйте результат по `hub_status` (по возрастанию), затем по `job_title` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "in `employee` `INTERSECT` + `UNION ALL` + `EXCEPT`.",
    "hintRu": "в `employee` `INTERSECT` + `UNION ALL` + `EXCEPT`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 398,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #13: Bronlar: Ham CONFIRMED Ham CANCELLED Yo'lovchilar Faqat CONFIRMED",
    "story": "Faqat `CONFIRMED` (`CONFIRMED EXCEPT CANCELLED`) hamda ikkalasida ham (`INTERSECT`) bor yo'lovchilar sonini ko'ramiz (`LIMIT 15`).",
    "taskUz": "To'plam amallari yordamida ('BOTH', 'CONFIRMED ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `passenger_id`, `last_name`, toifa yorlig'i (`b_cat`). Natijani `b_cat` bo'yicha o'sish, teng bo'lsa `passenger_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `booking, passenger`",
    "expectedSql": "SELECT p.passenger_id, p.last_name, 'BOTH' AS b_cat FROM (SELECT passenger_id FROM booking WHERE status = 'CONFIRMED' INTERSECT SELECT passenger_id FROM booking WHERE status = 'CANCELLED') b JOIN passenger p ON p.passenger_id = b.passenger_id UNION ALL SELECT p.passenger_id, p.last_name, 'CONFIRMED ONLY' FROM (SELECT passenger_id FROM booking WHERE status = 'CONFIRMED' EXCEPT SELECT passenger_id FROM booking WHERE status = 'CANCELLED') c JOIN passenger p ON p.passenger_id = c.passenger_id ORDER BY b_cat, passenger_id LIMIT 15",
    "hint": "Ikkala tarmoqni `passenger` bilan JOIN qiling.",
    "tags": [
      "MOCK_Q8_DRILL",
      "BOOKING"
    ],
    "solutions": [
      "SELECT p.passenger_id, p.last_name, 'BOTH' AS b_cat FROM (SELECT passenger_id FROM booking WHERE status = 'CONFIRMED' INTERSECT SELECT passenger_id FROM booking WHERE status = 'CANCELLED') b JOIN passenger p ON p.passenger_id = b.passenger_id UNION ALL SELECT p.passenger_id, p.last_name, 'CONFIRMED ONLY' FROM (SELECT passenger_id FROM booking WHERE status = 'CONFIRMED' EXCEPT SELECT passenger_id FROM booking WHERE status = 'CANCELLED') c JOIN passenger p ON p.passenger_id = c.passenger_id ORDER BY b_cat, passenger_id LIMIT 15"
    ],
    "task": "To'plam amallari yordamida ('BOTH', 'CONFIRMED ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `passenger_id`, `last_name`, toifa yorlig'i (`b_cat`). Natijani `b_cat` bo'yicha o'sish, teng bo'lsa `passenger_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `booking, passenger`",
    "explanation": "Ikkala tarmoqni `passenger` bilan JOIN qiling.",
    "titleEn": "Bookings: Set Comparison & Combining (#398)",
    "titleRu": "Бронирования: Сравнение и объединение множеств (#398)",
    "taskEn": "Using set operations with category labels ('BOTH', 'CONFIRMED ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `passenger_id`, `last_name`, branch label (`b_cat`). Sort results by `b_cat` (ascending), then `passenger_id` (ascending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `booking, passenger`",
    "taskRu": "С помощью операций над множествами с метками ('BOTH', 'CONFIRMED ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `passenger_id`, `last_name`, метка ветки (`b_cat`). Отсортируйте результат по `b_cat` (по возрастанию), затем по `passenger_id` (по возрастанию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `booking, passenger`",
    "hintEn": "both branch `passenger` with JOIN do / make.",
    "hintRu": "оба ветка `passenger` с JOIN сделайте.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 399,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #14: Airbus Turlari Uchun LHR MAN",
    "story": "Endi faqat `t.manufacturer = 'Airbus'` bo'yicha LHR va MAN ni Mock Q8 formatida chiqaring.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Qo'shimcha shart(lar): `manufacturer` qiymati `'Airbus'` ga teng. Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code WHERE t.manufacturer = 'Airbus' UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code WHERE t.manufacturer = 'Airbus' ORDER BY basing, type_code",
    "hint": "`WHERE t.manufacturer = 'Airbus'`.",
    "tags": [
      "MOCK_Q8_DRILL",
      "AIRBUS"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code WHERE t.manufacturer = 'Airbus' UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code WHERE t.manufacturer = 'Airbus' ORDER BY basing, type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Qo'shimcha shart(lar): `manufacturer` qiymati `'Airbus'` ga teng. Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "`WHERE t.manufacturer = 'Airbus'`.",
    "titleEn": "Aircraft: Set Comparison & Combining (#399)",
    "titleRu": "Самолёты: Сравнение и объединение множеств (#399)",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN' with category labels ('BOTH BASES', 'HEATHROW ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `type_code`, `type_code` and `model` joined with parentheses (formatted as `'type_code (model)'`) (`type_label`), branch label (`basing`). Extra filter(s): `manufacturer` equals `'Airbus'`. Sort results by `basing` (ascending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN' с метками ('BOTH BASES', 'HEATHROW ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `type_code`, `type_code` и в скобках `model` (в формате `'type_code (model)'`) (`type_label`), метка ветки (`basing`). Доп. условия: `manufacturer` равно `'Airbus'`. Отсортируйте результат по `basing` (по возрастанию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "`WHERE t.manufacturer = 'Airbus'`.",
    "hintRu": "`WHERE t.manufacturer = 'Airbus'`.",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  },
  {
    "id": 400,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Yakuniy Boss #15: Rasmiy Mock Q8 Rehearsal",
    "story": "Haqiqiy Mock Q8! `INTERSECT`, `EXCEPT`, `UNION ALL`, va `'BOTH BASES'` vs `'HEATHROW ONLY'` yorliqlari bilan `A320 (A320-200)` formati.",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code",
    "hint": "Birinchi tarmoq `INTERSECT` (`'BOTH BASES'`), ikkinchi tarmoq `EXCEPT` (`'HEATHROW ONLY'`), o'rtada `UNION ALL`!",
    "tags": [
      "MOCK_Q8_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code"
    ],
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'HEATHROW ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), toifa yorlig'i (`basing`). Natijani `basing` bo'yicha o'sish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "Birinchi tarmoq `INTERSECT` (`'BOTH BASES'`), ikkinchi tarmoq `EXCEPT` (`'HEATHROW ONLY'`), o'rtada `UNION ALL`!",
    "titleEn": "Aircraft: Set Comparison & Combining (#400)",
    "titleRu": "Самолёты: Сравнение и объединение множеств (#400)",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN' with category labels ('BOTH BASES', 'HEATHROW ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `type_code`, `type_code` and `model` joined with parentheses (formatted as `'type_code (model)'`) (`type_label`), branch label (`basing`). Sort results by `basing` (ascending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN' с метками ('BOTH BASES', 'HEATHROW ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `type_code`, `type_code` и в скобках `model` (в формате `'type_code (model)'`) (`type_label`), метка ветки (`basing`). Отсортируйте результат по `basing` (по возрастанию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "first branch `INTERSECT` (`'BOTH BASES'`), second branch `EXCEPT` (`'HEATHROW ONLY'`), Medium `UNION ALL`!",
    "hintRu": "первый ветка `INTERSECT` (`'BOTH BASES'`), второй ветка `EXCEPT` (`'HEATHROW ONLY'`), Средний `UNION ALL`!",
    "difficultyEn": "Sector 8 • Hard",
    "difficultyRu": "Сектор 8 • Сложный"
  }
];
  root.QUESTIONS_S8 = list;
  if (typeof module === 'object' && module.exports) {
    module.exports = list;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
