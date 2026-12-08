/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 8 (351–400)
 */
(function (root) {
  const list = [
  {
    "id": 351,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "UNION Asosi: Dublikatsiz Birlashtirish (LHR va MAN Turlari)",
    "story": "Mock Q8 asosi: `UNION` ikkita natijani birlashtirib, takrorlanuvchi qatorlarni avtomatik olib tashlaydi.",
    "taskUz": "`'LHR'` va `'MAN'` bazalarida mavjud bo'lgan barcha takrorlanmas `type_code` larni `UNION` bilan chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`'LHR'` va `'MAN'` bazalarida mavjud bo'lgan barcha takrorlanmas `type_code` larni `UNION` bilan chiqaring.",
    "explanation": "`SELECT type_code FROM aircraft WHERE home_base = 'LHR' UNION SELECT ...`."
  },
  {
    "id": 352,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "UNION ALL: Dublikatlarni Saqlab Birlashtirish",
    "story": "`UNION ALL` dublikatlarni o'chirmaydi va shuning uchun tezroq ishlaydi (ayniqsa har bir tarmoqda alohida teg bo'lganda!).",
    "taskUz": "`'LHR'` va `'MAN'` bazalaridagi barcha `type_code` va `'LHR'` / `'MAN'` yorliqlarini `UNION ALL` bilan chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`'LHR'` va `'MAN'` bazalaridagi barcha `type_code` va `'LHR'` / `'MAN'` yorliqlarini `UNION ALL` bilan chiqaring.",
    "explanation": "`UNION ALL` ikkala tarmoqni barcha qatorlari bilan birga saqlaydi."
  },
  {
    "id": 353,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "INTERSECT Asosi: Ikkala Bazada Ham Bor Samolyot Turlari",
    "story": "Mock Q8 ning 1-qismi: ham `'LHR'` da, ham `'MAN'` da uchraydigan `type_code` larni topamiz!",
    "taskUz": "`INTERSECT` yordamida ham `'LHR'`, ham `'MAN'` bazasida joylashgan `type_code` larni `type_code` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`INTERSECT` yordamida ham `'LHR'`, ham `'MAN'` bazasida joylashgan `type_code` larni `type_code` bo'yicha chiqaring.",
    "explanation": "`SELECT type_code ... WHERE home_base = 'LHR' INTERSECT SELECT type_code ... WHERE home_base = 'MAN'`."
  },
  {
    "id": 354,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "EXCEPT Asosi: Faqat LHR Da Bor, MAN Da Yo'q Turlar",
    "story": "Mock Q8 ning 2-qismi: birinchi to'plamdan ikkinchisini ayirish (`EXCEPT`).",
    "taskUz": "`EXCEPT` yordamida `'LHR'` da mavjud, lekin `'MAN'` da mavjud bo'lmagan `type_code` larni `type_code` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`EXCEPT` yordamida `'LHR'` da mavjud, lekin `'MAN'` da mavjud bo'lmagan `type_code` larni `type_code` bo'yicha chiqaring.",
    "explanation": "`LHR` so'rovidan `MAN` so'rovini `EXCEPT` qiling."
  },
  {
    "id": 355,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "EXCEPT Teskarisi: Faqat MAN Da Bor, LHR Da Yo'q Turlar",
    "story": "`A EXCEPT B` bilan `B EXCEPT A` bir xil emas! Manchesterda bor, lekin Heathrouwda yo'q tur qaysi (`B738`)?",
    "taskUz": "`'MAN'` da bor, lekin `'LHR'` da yo'q `type_code` larni `EXCEPT` bilan toping.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT type_code FROM aircraft WHERE home_base = 'MAN' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'LHR'",
    "hint": "Avval `'MAN'`, keyin `EXCEPT` `'LHR'`.",
    "tags": [
      "EXCEPT",
      "ORDER_MATTERS"
    ],
    "solutions": [
      "SELECT type_code FROM aircraft WHERE home_base = 'MAN' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'LHR'"
    ],
    "task": "`'MAN'` da bor, lekin `'LHR'` da yo'q `type_code` larni `EXCEPT` bilan toping.",
    "explanation": "Avval `'MAN'`, keyin `EXCEPT` `'LHR'`."
  },
  {
    "id": 356,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Employee vs Job Applicant: Ishga Olinganlar (INTERSECT)",
    "story": "Ham `employee`, ham `job_applicant` jadvalida ismi-familiyasi uchraydigan kishilar kimlar?",
    "taskUz": "`INTERSECT` yordamida har ikki jadvalda bor xodimlarning `first_name, last_name` ustunlarini `last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee, job_applicant`",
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
    "task": "`INTERSECT` yordamida har ikki jadvalda bor xodimlarning `first_name, last_name` ustunlarini `last_name` bo'yicha chiqaring.",
    "explanation": "Ikkala `SELECT` dagi ustunlar soni va turi bir xil bo'lishi shart."
  },
  {
    "id": 357,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Employee vs Job Applicant: Ishga Olinmagan Nomzodlar (EXCEPT)",
    "story": "`job_applicant` da bor, lekin `employee` da yo'q shaxslarni `EXCEPT` bilan toping.",
    "taskUz": "`SELECT first_name, last_name FROM job_applicant EXCEPT SELECT first_name, last_name FROM employee` so'rovini `last_name` bo'yicha saralab chiqaring.\n\n📋 **Manba Jadval(lar):** `job_applicant, employee`",
    "expectedSql": "SELECT first_name, last_name FROM job_applicant EXCEPT SELECT first_name, last_name FROM employee ORDER BY last_name",
    "hint": "`job_applicant EXCEPT employee`.",
    "tags": [
      "EXCEPT",
      "APPLICANT"
    ],
    "solutions": [
      "SELECT first_name, last_name FROM job_applicant EXCEPT SELECT first_name, last_name FROM employee ORDER BY last_name"
    ],
    "task": "`SELECT first_name, last_name FROM job_applicant EXCEPT SELECT first_name, last_name FROM employee` so'rovini `last_name` bo'yicha saralab chiqaring.",
    "explanation": "`job_applicant EXCEPT employee`."
  },
  {
    "id": 358,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Employee vs Job Applicant: Hech Qachon Ariza Topshirmagan Xodimlar (EXCEPT)",
    "story": "Teskari savol: to'g'ridan-to'g'ri (ariza jadvalisiz) ishga olingan `employee` lar.",
    "taskUz": "`SELECT first_name, last_name FROM employee EXCEPT SELECT first_name, last_name FROM job_applicant` so'rovini `last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee, job_applicant`",
    "expectedSql": "SELECT first_name, last_name FROM employee EXCEPT SELECT first_name, last_name FROM job_applicant ORDER BY last_name",
    "hint": "`employee EXCEPT job_applicant`.",
    "tags": [
      "EXCEPT",
      "EMPLOYEE"
    ],
    "solutions": [
      "SELECT first_name, last_name FROM employee EXCEPT SELECT first_name, last_name FROM job_applicant ORDER BY last_name"
    ],
    "task": "`SELECT first_name, last_name FROM employee EXCEPT SELECT first_name, last_name FROM job_applicant` so'rovini `last_name` bo'yicha chiqaring.",
    "explanation": "`employee EXCEPT job_applicant`."
  },
  {
    "id": 359,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Umumiy Talantlar Ro'yxati (UNION)",
    "story": "`employee` va `job_applicant` dagi barcha takrorlanmas ismlar va lavozimlarni `UNION` bilan chiqaring.",
    "taskUz": "`SELECT first_name, last_name, job_title FROM employee UNION SELECT first_name, last_name, job_title FROM job_applicant` so'rovini `last_name, first_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee, job_applicant`",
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
    "task": "`SELECT first_name, last_name, job_title FROM employee UNION SELECT first_name, last_name, job_title FROM job_applicant` so'rovini `last_name, first_name` bo'yicha chiqaring.",
    "explanation": "`UNION` dublikat shaxslarni bitta qilib beradi."
  },
  {
    "id": 360,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "LHR va TAS Bazalari Kesishmasi (INTERSECT)",
    "story": "Ham Londonda (`LHR`), ham Toshkentda (`TAS`) joylashgan samolyot turlari qaysilar?",
    "taskUz": "`INTERSECT` yordamida `'LHR'` va `'TAS'` bazalaridagi umumiy `type_code` larni `type_code` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`INTERSECT` yordamida `'LHR'` va `'TAS'` bazalaridagi umumiy `type_code` larni `type_code` bo'yicha chiqaring.",
    "explanation": "`WHERE home_base = 'LHR' INTERSECT ... WHERE home_base = 'TAS'`."
  },
  {
    "id": 361,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "TAS Da Bor, MAN Da Yo'q Samolyot Turlari (EXCEPT)",
    "story": "Toshkent (`TAS`) bazasida bor, lekin Manchester (`MAN`) da yo'q `type_code` lar.",
    "taskUz": "`EXCEPT` bilan `'TAS'` da bor, `'MAN'` da yo'q `type_code` larni `type_code` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`EXCEPT` bilan `'TAS'` da bor, `'MAN'` da yo'q `type_code` larni `type_code` bo'yicha chiqaring.",
    "explanation": "`TAS EXCEPT MAN`."
  },
  {
    "id": 362,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Flotda Umuman Yo'q Samolyot Turi (EXCEPT Bilan Anti-Join)",
    "story": "`aircraft_type` dan `aircraft` dagi mavjud turlarni `EXCEPT` bilan ayirsak nima qoladi? (`B744`!)",
    "taskUz": "`SELECT type_code FROM aircraft_type EXCEPT SELECT type_code FROM aircraft` so'rovini bajaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT type_code FROM aircraft_type EXCEPT SELECT type_code FROM aircraft",
    "hint": "Ikkala jadvaldan `type_code` ni tanlab `EXCEPT` qiling.",
    "tags": [
      "EXCEPT",
      "ANTI_JOIN"
    ],
    "solutions": [
      "SELECT type_code FROM aircraft_type EXCEPT SELECT type_code FROM aircraft"
    ],
    "task": "`SELECT type_code FROM aircraft_type EXCEPT SELECT type_code FROM aircraft` so'rovini bajaring.",
    "explanation": "Ikkala jadvaldan `type_code` ni tanlab `EXCEPT` qiling."
  },
  {
    "id": 363,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Xodimi Ham, Samolyoti Ham Bor Aeroportlar (INTERSECT)",
    "story": "Qaysi aeroportlarda ham xodim (`employee.base_airport`), ham samolyot (`aircraft.home_base`) bazasi joylashgan?",
    "taskUz": "`SELECT base_airport FROM employee INTERSECT SELECT home_base FROM aircraft WHERE home_base IS NOT NULL` so'rovini `1` bo'yicha saralab chiqaring.\n\n📋 **Manba Jadval(lar):** `employee, aircraft`",
    "expectedSql": "SELECT base_airport AS airport_code FROM employee INTERSECT SELECT home_base FROM aircraft WHERE home_base IS NOT NULL ORDER BY airport_code",
    "hint": "`ORDER BY` birinchi `SELECT` dagi ustun nomidan (`airport_code`) foydalanadi.",
    "tags": [
      "INTERSECT",
      "AIRPORT"
    ],
    "solutions": [
      "SELECT base_airport AS airport_code FROM employee INTERSECT SELECT home_base FROM aircraft WHERE home_base IS NOT NULL ORDER BY airport_code"
    ],
    "task": "`SELECT base_airport FROM employee INTERSECT SELECT home_base FROM aircraft WHERE home_base IS NOT NULL` so'rovini `1` bo'yicha saralab chiqaring.",
    "explanation": "`ORDER BY` birinchi `SELECT` dagi ustun nomidan (`airport_code`) foydalanadi."
  },
  {
    "id": 364,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Hubdan Uchmaydigan, Faqat Qabul Qiluvchi Aeroportlar (EXCEPT)",
    "story": "`route.destination_code` da bor, lekin `route.origin_code` da yo'q (`EXCEPT`) aeroport kodlari!",
    "taskUz": "`SELECT destination_code AS airport_code FROM route EXCEPT SELECT origin_code FROM route ORDER BY airport_code` so'rovini yozing.\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "SELECT destination_code AS airport_code FROM route EXCEPT SELECT origin_code FROM route ORDER BY airport_code",
    "hint": "`destination_code EXCEPT origin_code`.",
    "tags": [
      "EXCEPT",
      "ROUTE"
    ],
    "solutions": [
      "SELECT destination_code AS airport_code FROM route EXCEPT SELECT origin_code FROM route ORDER BY airport_code"
    ],
    "task": "`SELECT destination_code AS airport_code FROM route EXCEPT SELECT origin_code FROM route ORDER BY airport_code` so'rovini yozing.",
    "explanation": "`destination_code EXCEPT origin_code`."
  },
  {
    "id": 365,
    "sector": 8,
    "difficulty": "Sektor 8 • Oson",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "LHR va DXB Ga Uchadigan Umumiy Manzillar (INTERSECT)",
    "story": "Ham `'LHR'` dan, ham `'DXB'` dan to'g'ridan-to'g'ri reys boradigan umumiy manzil aeroportlari.",
    "taskUz": "`SELECT destination_code FROM route WHERE origin_code = 'LHR' INTERSECT SELECT destination_code FROM route WHERE origin_code = 'DXB' ORDER BY destination_code` so'rovini bajaring.\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "SELECT destination_code FROM route WHERE origin_code = 'LHR' INTERSECT SELECT destination_code FROM route WHERE origin_code = 'DXB' ORDER BY destination_code",
    "hint": "`INTERSECT` umumiy manzillarni chiqaradi.",
    "tags": [
      "INTERSECT",
      "ROUTE"
    ],
    "solutions": [
      "SELECT destination_code FROM route WHERE origin_code = 'LHR' INTERSECT SELECT destination_code FROM route WHERE origin_code = 'DXB' ORDER BY destination_code"
    ],
    "task": "`SELECT destination_code FROM route WHERE origin_code = 'LHR' INTERSECT SELECT destination_code FROM route WHERE origin_code = 'DXB' ORDER BY destination_code` so'rovini bajaring.",
    "explanation": "`INTERSECT` umumiy manzillarni chiqaradi."
  },
  {
    "id": 366,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "INTERSECT Natijasini aircraft_type Bilan JOIN Qilish",
    "story": "Mock Q8 da `INTERSECT` faqat `type_code` ni beradi; uning `model` nomini olish uchun `FROM (... INTERSECT ...) b JOIN aircraft_type t` qilamiz!",
    "taskUz": "`'LHR'` va `'MAN'` da ham bor turlarning `t.type_code` va `t.model` ustunlarini `t.type_code` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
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
    "task": "`'LHR'` va `'MAN'` da ham bor turlarning `t.type_code` va `t.model` ustunlarini `t.type_code` bo'yicha chiqaring.",
    "explanation": "`INTERSECT` ni qavsda `FROM (...) b` qilib yozing va `JOIN aircraft_type t` ulang."
  },
  {
    "id": 367,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "EXCEPT Natijasini aircraft_type Bilan JOIN Qilish",
    "story": "Endi faqat `'LHR'` da bor (`EXCEPT 'MAN'`) turlarga `aircraft_type` dan `model` qo'shing.",
    "taskUz": "`'LHR'` da bor, `'MAN'` da yo'q turlar uchun `t.type_code`, `t.manufacturer`, `t.model` ustunlarini `t.type_code` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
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
    "task": "`'LHR'` da bor, `'MAN'` da yo'q turlar uchun `t.type_code`, `t.manufacturer`, `t.model` ustunlarini `t.type_code` bo'yicha chiqaring.",
    "explanation": "`FROM (... EXCEPT ...) h JOIN aircraft_type t ON t.type_code = h.type_code`."
  },
  {
    "id": 368,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Labeli: 'A320 (A320-200)' Formatida type_label",
    "story": "`t.type_code || ' (' || t.model || ')' AS type_label` ifodasini `UNION ALL` ichida sinaymiz.",
    "taskUz": "`INTERSECT` (`'LHR'` & `'MAN'`) natijasiga `t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `'BOTH BASES' AS basing` ustunlarini `t.type_code` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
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
    "task": "`INTERSECT` (`'LHR'` & `'MAN'`) natijasiga `t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `'BOTH BASES' AS basing` ustunlarini `t.type_code` bo'yicha chiqaring.",
    "explanation": "`t.type_code || ' (' || t.model || ')' AS type_label`."
  },
  {
    "id": 369,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Yo'nalishlar To'plamini Teglash: 'BOTH HUBS' vs 'TAS ONLY'",
    "story": "`'TAS'` va `'LHR'` dan uchiladigan manzil aeroportlarini solishtiramiz.",
    "taskUz": "Ham `'TAS'`, ham `'LHR'` dan uchiladigan manzillarni `'BOTH HUBS'` deb, faqat `'TAS'` dan uchiladiganlarni `'TAS ONLY'` deb `UNION ALL` bilan `ap.airport_code`, `ap.city`, `label` ko'rinishida `label, ap.airport_code` saralab chiqaring.\n\n📋 **Manba Jadval(lar):** `route, airport`",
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
    "task": "Ham `'TAS'`, ham `'LHR'` dan uchiladigan manzillarni `'BOTH HUBS'` deb, faqat `'TAS'` dan uchiladiganlarni `'TAS ONLY'` deb `UNION ALL` bilan `ap.airport_code`, `ap.city`, `label` ko'rinishida `label, ap.airport_code` saralab chiqaring.",
    "explanation": "Mock Q8 naqshini `route` va `airport` ga qo'llang."
  },
  {
    "id": 370,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Nomzodlar To'plami: 'HIRED' (INTERSECT) vs 'NOT HIRED' (EXCEPT)",
    "story": "Barcha `job_applicant` larni `INTERSECT` va `EXCEPT` yordamida ikki guruhga ajratamiz.",
    "taskUz": "Ishga olingan nomzodlarni `'HIRED' AS status`, olinmaganlarni `'NOT HIRED'` teglari bilan `first_name`, `last_name`, `status` ustunlarida `status, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `job_applicant, employee`",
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
    "task": "Ishga olingan nomzodlarni `'HIRED' AS status`, olinmaganlarni `'NOT HIRED'` teglari bilan `first_name`, `last_name`, `status` ustunlarida `status, last_name` chiqaring.",
    "explanation": "`INTERSECT` va `EXCEPT` ni `UNION ALL` bilan birlashtiring."
  },
  {
    "id": 371,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "2025 Yanvar va Aprel Parvoz Qilgan Samolyotlar (INTERSECT)",
    "story": "Ham 2025-yil yanvarda, ham 2025-yil aprel 1–10 da `COMPLETED` parvoz qilgan samolyotlar ro'yxati (`aircraft_type` modeli bilan).",
    "taskUz": "`INTERSECT` yordamida ikkala davrda ham uchgan samolyotlarning `a.registration`, `t.model` ustunlarini `a.registration` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft, aircraft_type`",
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
    "task": "`INTERSECT` yordamida ikkala davrda ham uchgan samolyotlarning `a.registration`, `t.model` ustunlarini `a.registration` bo'yicha chiqaring.",
    "explanation": "`FROM (... INTERSECT ...) f JOIN aircraft a ... JOIN aircraft_type t`."
  },
  {
    "id": 372,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "A-CHECK Ham, C-CHECK Ham O'tgan Samolyotlar (INTERSECT)",
    "story": "`maintenance_event` jadvaliga ko'ra ham `'A-CHECK'`, ham `'C-CHECK'` ko'rgan samolyotlar.",
    "taskUz": "`INTERSECT` orqali ikkala tekshiruvdan ham o'tgan samolyotlarning `a.registration`, `a.type_code` ustunlarini `a.registration` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event, aircraft`",
    "expectedSql": "SELECT a.registration, a.type_code FROM (SELECT aircraft_id FROM maintenance_event WHERE event_type = 'A-CHECK' INTERSECT SELECT aircraft_id FROM maintenance_event WHERE event_type = 'C-CHECK') m JOIN aircraft a ON a.aircraft_id = m.aircraft_id ORDER BY a.registration",
    "hint": "`WHERE event_type = 'A-CHECK' INTERSECT ... WHERE event_type = 'C-CHECK'`.",
    "tags": [
      "INTERSECT",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT a.registration, a.type_code FROM (SELECT aircraft_id FROM maintenance_event WHERE event_type = 'A-CHECK' INTERSECT SELECT aircraft_id FROM maintenance_event WHERE event_type = 'C-CHECK') m JOIN aircraft a ON a.aircraft_id = m.aircraft_id ORDER BY a.registration"
    ],
    "task": "`INTERSECT` orqali ikkala tekshiruvdan ham o'tgan samolyotlarning `a.registration`, `a.type_code` ustunlarini `a.registration` bo'yicha chiqaring.",
    "explanation": "`WHERE event_type = 'A-CHECK' INTERSECT ... WHERE event_type = 'C-CHECK'`."
  },
  {
    "id": 373,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "AOG Bo'lgan, Lekin B-CHECK Ko'rmagan Samolyotlar (EXCEPT)",
    "story": "`'AOG'` hodisasiga tushgan, lekin `'B-CHECK'` dan o'tmagan samolyotlar.",
    "taskUz": "`EXCEPT` yordamida `a.registration`, `a.home_base` ustunlarini `a.registration` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event, aircraft`",
    "expectedSql": "SELECT a.registration, a.home_base FROM (SELECT aircraft_id FROM maintenance_event WHERE event_type = 'AOG' EXCEPT SELECT aircraft_id FROM maintenance_event WHERE event_type = 'B-CHECK') m JOIN aircraft a ON a.aircraft_id = m.aircraft_id ORDER BY a.registration",
    "hint": "`event_type = 'AOG' EXCEPT ... event_type = 'B-CHECK'`.",
    "tags": [
      "EXCEPT",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT a.registration, a.home_base FROM (SELECT aircraft_id FROM maintenance_event WHERE event_type = 'AOG' EXCEPT SELECT aircraft_id FROM maintenance_event WHERE event_type = 'B-CHECK') m JOIN aircraft a ON a.aircraft_id = m.aircraft_id ORDER BY a.registration"
    ],
    "task": "`EXCEPT` yordamida `a.registration`, `a.home_base` ustunlarini `a.registration` bo'yicha chiqaring.",
    "explanation": "`event_type = 'AOG' EXCEPT ... event_type = 'B-CHECK'`."
  },
  {
    "id": 374,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Uch Ta Tarmoqni UNION ALL Bilan Birlashtirish (LHR vs MAN)",
    "story": "Faqat `'BOTH BASES'` va `'HEATHROW ONLY'` emas, uchinchi toifa `'MANCHESTER ONLY'` (`MAN EXCEPT LHR`) ni ham qo'shamiz!",
    "taskUz": "`'BOTH BASES'`, `'HEATHROW ONLY'` va `'MANCHESTER ONLY'` toifalarini `UNION ALL` bilan `t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `basing` ko'rinishida `basing, type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'MANCHESTER ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'MAN' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'LHR') m JOIN aircraft_type t ON t.type_code = m.type_code ORDER BY basing, type_code",
    "hint": "3 ta tarmoq: `LHR INTERSECT MAN`, `LHR EXCEPT MAN`, `MAN EXCEPT LHR`.",
    "tags": [
      "MOCK_Q8_DRILL",
      "UNION_ALL_3"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'MANCHESTER ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'MAN' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'LHR') m JOIN aircraft_type t ON t.type_code = m.type_code ORDER BY basing, type_code"
    ],
    "task": "`'BOTH BASES'`, `'HEATHROW ONLY'` va `'MANCHESTER ONLY'` toifalarini `UNION ALL` bilan `t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `basing` ko'rinishida `basing, type_code` chiqaring.",
    "explanation": "3 ta tarmoq: `LHR INTERSECT MAN`, `LHR EXCEPT MAN`, `MAN EXCEPT LHR`."
  },
  {
    "id": 375,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "LHR va LGW Bazalari Kesishmasi va Farqi",
    "story": "Londonning ikkita aeroporti: Heathrow (`LHR`) va Gatwick (`LGW`) dagi samolyot turlarini solishtiring.",
    "taskUz": "`'BOTH LONDON'`, `'HEATHROW ONLY'` (`LHR EXCEPT LGW`) yorliqlari bilan `t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `basing` ustunlarini `basing, type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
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
    "task": "`'BOTH LONDON'`, `'HEATHROW ONLY'` (`LHR EXCEPT LGW`) yorliqlari bilan `t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `basing` ustunlarini `basing, type_code` chiqaring.",
    "explanation": "`MAN` o'rniga `LGW` qo'ying."
  },
  {
    "id": 376,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "WEB va MOBILE Bron Qilgan Yo'lovchilar (INTERSECT)",
    "story": "Ham `WEB`, ham `MOBILE` orqali bron qilgan mijozlarni `INTERSECT` bilan toping (yoki `WEB` da bor, `PHONE` da yo'qlar!).",
    "taskUz": "`WEB` orqali bron qilgan, lekin `AGENT` orqali bron qilmagan yo'lovchilarni `EXCEPT` bilan `p.passenger_id`, `p.first_name`, `p.last_name` ko'rinishida `p.passenger_id LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `booking, passenger`",
    "expectedSql": "SELECT p.passenger_id, p.first_name, p.last_name FROM (SELECT passenger_id FROM booking WHERE channel = 'WEB' EXCEPT SELECT passenger_id FROM booking WHERE channel = 'AGENT') x JOIN passenger p ON p.passenger_id = x.passenger_id ORDER BY p.passenger_id LIMIT 15",
    "hint": "`WHERE channel = 'WEB' EXCEPT ... WHERE channel = 'AGENT'`.",
    "tags": [
      "EXCEPT",
      "BOOKING"
    ],
    "solutions": [
      "SELECT p.passenger_id, p.first_name, p.last_name FROM (SELECT passenger_id FROM booking WHERE channel = 'WEB' EXCEPT SELECT passenger_id FROM booking WHERE channel = 'AGENT') x JOIN passenger p ON p.passenger_id = x.passenger_id ORDER BY p.passenger_id LIMIT 15"
    ],
    "task": "`WEB` orqali bron qilgan, lekin `AGENT` orqali bron qilmagan yo'lovchilarni `EXCEPT` bilan `p.passenger_id`, `p.first_name`, `p.last_name` ko'rinishida `p.passenger_id LIMIT 15` chiqaring.",
    "explanation": "`WHERE channel = 'WEB' EXCEPT ... WHERE channel = 'AGENT'`."
  },
  {
    "id": 377,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "UNION ALL Bilan Yil Bo'yicha Umumiy Statistika Qatori (Rollup uslubi)",
    "story": "`UNION ALL` yordamida detallar qatori ostiga `'TOTAL'` umumiy qatorini qo'shing.",
    "taskUz": "Har bir `manufacturer` uchun `manufacturer`, `COUNT(*) AS type_cnt`, va uning ostiga `UNION ALL SELECT 'TOTAL', COUNT(*) FROM aircraft_type` qatorini chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "expectedSql": "SELECT manufacturer, COUNT(*) AS type_cnt FROM aircraft_type GROUP BY manufacturer UNION ALL SELECT 'TOTAL', COUNT(*) FROM aircraft_type",
    "hint": "`UNION ALL` ostiga bitta umumiy agregat `SELECT` ulang.",
    "tags": [
      "UNION_ALL",
      "SUMMARY"
    ],
    "solutions": [
      "SELECT manufacturer, COUNT(*) AS type_cnt FROM aircraft_type GROUP BY manufacturer UNION ALL SELECT 'TOTAL', COUNT(*) FROM aircraft_type"
    ],
    "task": "Har bir `manufacturer` uchun `manufacturer`, `COUNT(*) AS type_cnt`, va uning ostiga `UNION ALL SELECT 'TOTAL', COUNT(*) FROM aircraft_type` qatorini chiqaring.",
    "explanation": "`UNION ALL` ostiga bitta umumiy agregat `SELECT` ulang."
  },
  {
    "id": 378,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "To'plam Amallari Ustuvorligi: INTERSECT Avval Bajariladi!",
    "story": "SQL standartida `INTERSECT` har doim `UNION` va `EXCEPT` dan oldin bajariladi, lekin qavs qo'yish o'qilishini osonlashtiradi.",
    "taskUz": "`(SELECT type_code FROM aircraft WHERE home_base = 'LHR' UNION SELECT type_code FROM aircraft WHERE home_base = 'LGW') INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'TAS'` so'rovini `type_code` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`(SELECT type_code FROM aircraft WHERE home_base = 'LHR' UNION SELECT type_code FROM aircraft WHERE home_base = 'LGW') INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'TAS'` so'rovini `type_code` bo'yicha chiqaring.",
    "explanation": "Qavs ichidagi `UNION` dan keyin `TAS` bilan `INTERSECT` qiling."
  },
  {
    "id": 379,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "4-Hubdan Ikkisida (LHR vs TAS) Mavjud Lavozimlar",
    "story": "Xodimlarning `job_title` larini `LHR` va `TAS` o'rtasida `INTERSECT` va `EXCEPT` bilan solishtiring.",
    "taskUz": "Ham `'LHR'`, ham `'TAS'` da bor lavozimlarni `'BOTH'`, faqat `'LHR'` da borlarini `'LHR ONLY'` tegida `job_title`, `presence` ko'rinishida `presence, job_title` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT job_title, 'BOTH' AS presence FROM (SELECT job_title FROM employee WHERE base_airport = 'LHR' INTERSECT SELECT job_title FROM employee WHERE base_airport = 'TAS') b UNION ALL SELECT job_title, 'LHR ONLY' FROM (SELECT job_title FROM employee WHERE base_airport = 'LHR' EXCEPT SELECT job_title FROM employee WHERE base_airport = 'TAS') l ORDER BY presence, job_title",
    "hint": "`INTERSECT` + `UNION ALL` + `EXCEPT`.",
    "tags": [
      "MOCK_Q8_DRILL",
      "EMPLOYEE"
    ],
    "solutions": [
      "SELECT job_title, 'BOTH' AS presence FROM (SELECT job_title FROM employee WHERE base_airport = 'LHR' INTERSECT SELECT job_title FROM employee WHERE base_airport = 'TAS') b UNION ALL SELECT job_title, 'LHR ONLY' FROM (SELECT job_title FROM employee WHERE base_airport = 'LHR' EXCEPT SELECT job_title FROM employee WHERE base_airport = 'TAS') l ORDER BY presence, job_title"
    ],
    "task": "Ham `'LHR'`, ham `'TAS'` da bor lavozimlarni `'BOTH'`, faqat `'LHR'` da borlarini `'LHR ONLY'` tegida `job_title`, `presence` ko'rinishida `presence, job_title` chiqaring.",
    "explanation": "`INTERSECT` + `UNION ALL` + `EXCEPT`."
  },
  {
    "id": 380,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "ACTIVE Samolyotlar Uchun LHR vs MAN Taqqoslashi",
    "story": "Endi `status = 'ACTIVE'` shartini qo'shib, faqat faol samolyot turlarini solishtiramiz (`MAINTENANCE` va `STORED` kirmaydi).",
    "taskUz": "`status = 'ACTIVE'` bo'yicha `'LHR'` va `'MAN'` ni solishtirib, `'BOTH BASES'` va `'HEATHROW ONLY'` qatorlarini `t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `basing` ko'rinishida `basing, type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' AND status = 'ACTIVE' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN' AND status = 'ACTIVE') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' AND status = 'ACTIVE' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN' AND status = 'ACTIVE') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code",
    "hint": "Ikkala bazadagi barcha 4 ta `SELECT` ga `AND status = 'ACTIVE'` qo'shing.",
    "tags": [
      "MOCK_Q8_DRILL",
      "ACTIVE"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' AND status = 'ACTIVE' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN' AND status = 'ACTIVE') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' AND status = 'ACTIVE' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN' AND status = 'ACTIVE') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code"
    ],
    "task": "`status = 'ACTIVE'` bo'yicha `'LHR'` va `'MAN'` ni solishtirib, `'BOTH BASES'` va `'HEATHROW ONLY'` qatorlarini `t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `basing` ko'rinishida `basing, type_code` chiqaring.",
    "explanation": "Ikkala bazadagi barcha 4 ta `SELECT` ga `AND status = 'ACTIVE'` qo'shing."
  },
  {
    "id": 381,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "LHR va DXB Yo'nalishlari: Shahar Nomi Bilan Solishtirish",
    "story": "`route` dagi manzillarni `INTERSECT` va `EXCEPT` orqali ajratib, `airport` dan shahar nomini qo'shing.",
    "taskUz": "Ham `'LHR'`, ham `'DXB'` dan uchiladigan shaharlarni `'BOTH HUBS'` va faqat `'LHR'` dan uchiladiganlarni `'LHR ONLY'` deb `ap.airport_code`, `ap.city`, `hub_flag` ustunlarida `hub_flag, ap.airport_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `route, airport`",
    "expectedSql": "SELECT ap.airport_code, ap.city, 'BOTH HUBS' AS hub_flag FROM (SELECT destination_code FROM route WHERE origin_code = 'LHR' INTERSECT SELECT destination_code FROM route WHERE origin_code = 'DXB') b JOIN airport ap ON ap.airport_code = b.destination_code UNION ALL SELECT ap.airport_code, ap.city, 'LHR ONLY' FROM (SELECT destination_code FROM route WHERE origin_code = 'LHR' EXCEPT SELECT destination_code FROM route WHERE origin_code = 'DXB') l JOIN airport ap ON ap.airport_code = l.destination_code ORDER BY hub_flag, airport_code",
    "hint": "`route` da `INTERSECT` va `EXCEPT` + `JOIN airport`.",
    "tags": [
      "SET_OPS",
      "ROUTE"
    ],
    "solutions": [
      "SELECT ap.airport_code, ap.city, 'BOTH HUBS' AS hub_flag FROM (SELECT destination_code FROM route WHERE origin_code = 'LHR' INTERSECT SELECT destination_code FROM route WHERE origin_code = 'DXB') b JOIN airport ap ON ap.airport_code = b.destination_code UNION ALL SELECT ap.airport_code, ap.city, 'LHR ONLY' FROM (SELECT destination_code FROM route WHERE origin_code = 'LHR' EXCEPT SELECT destination_code FROM route WHERE origin_code = 'DXB') l JOIN airport ap ON ap.airport_code = l.destination_code ORDER BY hub_flag, airport_code"
    ],
    "task": "Ham `'LHR'`, ham `'DXB'` dan uchiladigan shaharlarni `'BOTH HUBS'` va faqat `'LHR'` dan uchiladiganlarni `'LHR ONLY'` deb `ap.airport_code`, `ap.city`, `hub_flag` ustunlarida `hub_flag, ap.airport_code` chiqaring.",
    "explanation": "`route` da `INTERSECT` va `EXCEPT` + `JOIN airport`."
  },
  {
    "id": 382,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Qishki (Yanvar) vs Bahorgi (Aprel) Kapitanlar Faolligi",
    "story": "Ham Yanvarda, ham Aprelda parvoz qilgan kapitanlar (`INTERSECT`) va faqat Yanvarda uchganlar (`EXCEPT`).",
    "taskUz": "`'BOTH MONTHS'` va `'JAN ONLY'` toifalari bilan kapitanlarning `e.emp_id`, `e.last_name`, `period_flag` ustunlarini `period_flag, e.last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, employee`",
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
    "task": "`'BOTH MONTHS'` va `'JAN ONLY'` toifalari bilan kapitanlarning `e.emp_id`, `e.last_name`, `period_flag` ustunlarini `period_flag, e.last_name` chiqaring.",
    "explanation": "`captain_id` lar ustida `INTERSECT` va `EXCEPT` bajaring."
  },
  {
    "id": 383,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "2018-yildan Oldingi va Keyingi Bazalardagi Turlar (INTERSECT)",
    "story": "Ham `2018` gacha, ham `2018` dan keyin yetkazib berilgan samolyot turi qaysi (`B788`)?",
    "taskUz": "`SELECT type_code FROM aircraft WHERE delivery_date < DATE '2018-01-01' INTERSECT SELECT type_code FROM aircraft WHERE delivery_date >= DATE '2018-01-01'` so'rovini `type_code` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT type_code FROM aircraft WHERE delivery_date < DATE '2018-01-01' INTERSECT SELECT type_code FROM aircraft WHERE delivery_date >= DATE '2018-01-01' ORDER BY type_code",
    "hint": "Ikki davr bo'yicha `INTERSECT`.",
    "tags": [
      "INTERSECT",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT type_code FROM aircraft WHERE delivery_date < DATE '2018-01-01' INTERSECT SELECT type_code FROM aircraft WHERE delivery_date >= DATE '2018-01-01' ORDER BY type_code"
    ],
    "task": "`SELECT type_code FROM aircraft WHERE delivery_date < DATE '2018-01-01' INTERSECT SELECT type_code FROM aircraft WHERE delivery_date >= DATE '2018-01-01'` so'rovini `type_code` bo'yicha chiqaring.",
    "explanation": "Ikki davr bo'yicha `INTERSECT`."
  },
  {
    "id": 384,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "DISTINCT Bilan UNION ALL Farqini Ko'rish (Base + Type)",
    "story": "`DISTINCT` ishlatmasdan `UNION` va `UNION ALL` o'rtasidagi qatorlar soni farqini sinang.",
    "taskUz": "`'LHR'` dagi barcha samolyotlarning `type_code` va `'LHR'` belgisini, `'MAN'` dagi barcha samolyotlarning `type_code` va `'MAN'` belgisini `UNION ALL` bilan (`DISTINCT` siz!) `base, type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT type_code, 'LHR' AS base FROM aircraft WHERE home_base = 'LHR' UNION ALL SELECT type_code, 'MAN' AS base FROM aircraft WHERE home_base = 'MAN' ORDER BY base, type_code",
    "hint": "`UNION ALL` takrorlanishlarni ham saqlab qoladi.",
    "tags": [
      "UNION_ALL",
      "DISTINCT_VS_ALL"
    ],
    "solutions": [
      "SELECT type_code, 'LHR' AS base FROM aircraft WHERE home_base = 'LHR' UNION ALL SELECT type_code, 'MAN' AS base FROM aircraft WHERE home_base = 'MAN' ORDER BY base, type_code"
    ],
    "task": "`'LHR'` dagi barcha samolyotlarning `type_code` va `'LHR'` belgisini, `'MAN'` dagi barcha samolyotlarning `type_code` va `'MAN'` belgisini `UNION ALL` bilan (`DISTINCT` siz!) `base, type_code` chiqaring.",
    "explanation": "`UNION ALL` takrorlanishlarni ham saqlab qoladi."
  },
  {
    "id": 385,
    "sector": 8,
    "difficulty": "Sektor 8 • O'rta",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Samolyotlar Statusi Bo'yicha EXCEPT (MAINTENANCE EXCEPT STORED turlari)",
    "story": "`MAINTENANCE` holatidagi samolyot turlaridan `STORED` holatidagi turlarni ayiring.",
    "taskUz": "`SELECT type_code FROM aircraft WHERE status = 'MAINTENANCE' EXCEPT SELECT type_code FROM aircraft WHERE status = 'STORED'` so'rovini `type_code` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT type_code FROM aircraft WHERE status = 'MAINTENANCE' EXCEPT SELECT type_code FROM aircraft WHERE status = 'STORED' ORDER BY type_code",
    "hint": "`status = 'MAINTENANCE' EXCEPT status = 'STORED'`.",
    "tags": [
      "EXCEPT",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT type_code FROM aircraft WHERE status = 'MAINTENANCE' EXCEPT SELECT type_code FROM aircraft WHERE status = 'STORED' ORDER BY type_code"
    ],
    "task": "`SELECT type_code FROM aircraft WHERE status = 'MAINTENANCE' EXCEPT SELECT type_code FROM aircraft WHERE status = 'STORED'` so'rovini `type_code` bo'yicha chiqaring.",
    "explanation": "`status = 'MAINTENANCE' EXCEPT status = 'STORED'`."
  },
  {
    "id": 386,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #1: LHR vs TAS Taqqoslashi",
    "story": "Mock Q8 naqshida `'LHR'` va `'TAS'` bazalarini solishtiring (`'BOTH BASES'` vs `'HEATHROW ONLY'`).",
    "taskUz": "`'LHR'` va `'TAS'` uchun `t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `basing` (`'BOTH BASES'` / `'HEATHROW ONLY'`) ustunlarini `basing, type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'TAS') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'TAS') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code",
    "hint": "`'MAN'` o'rniga `'TAS'` yozing.",
    "tags": [
      "MOCK_Q8_DRILL",
      "TAS"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'TAS') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'TAS') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code"
    ],
    "task": "`'LHR'` va `'TAS'` uchun `t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `basing` (`'BOTH BASES'` / `'HEATHROW ONLY'`) ustunlarini `basing, type_code` chiqaring.",
    "explanation": "`'MAN'` o'rniga `'TAS'` yozing."
  },
  {
    "id": 387,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #2: LHR vs EDI Taqqoslashi",
    "story": "Heathrow (`'LHR'`) va Edinburgh (`'EDI'`) bazalaridagi samolyot turlarini Mock Q8 formatida solishtiring.",
    "taskUz": "`'LHR'` va `'EDI'` uchun `t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `basing` (`'BOTH BASES'` / `'HEATHROW ONLY'`) ustunlarini `basing, type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'EDI') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'EDI') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code",
    "hint": "`'EDI'` bilan `INTERSECT` va `EXCEPT`.",
    "tags": [
      "MOCK_Q8_DRILL",
      "EDI"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'EDI') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'EDI') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code"
    ],
    "task": "`'LHR'` va `'EDI'` uchun `t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `basing` (`'BOTH BASES'` / `'HEATHROW ONLY'`) ustunlarini `basing, type_code` chiqaring.",
    "explanation": "`'EDI'` bilan `INTERSECT` va `EXCEPT`."
  },
  {
    "id": 388,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #3: Ishlab Chiqaruvchi Ham Ko'rsatilsin",
    "story": "`type_label` da ishlab chiqaruvchi ham qatnashsin: `'A320 (Airbus A320-200)'`.",
    "taskUz": "Mock Q8 so'rovida `t.type_code || ' (' || t.manufacturer || ' ' || t.model || ')' AS type_label` ko'rinishida `'BOTH BASES'` va `'HEATHROW ONLY'` qatorlarini `basing, type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.manufacturer || ' ' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.manufacturer || ' ' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code",
    "hint": "`t.manufacturer` ni matn ichiga ulang.",
    "tags": [
      "MOCK_Q8_DRILL",
      "STRING_FORMAT"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.manufacturer || ' ' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.manufacturer || ' ' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code"
    ],
    "task": "Mock Q8 so'rovida `t.type_code || ' (' || t.manufacturer || ' ' || t.model || ')' AS type_label` ko'rinishida `'BOTH BASES'` va `'HEATHROW ONLY'` qatorlarini `basing, type_code` chiqaring.",
    "explanation": "`t.manufacturer` ni matn ichiga ulang."
  },
  {
    "id": 389,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #4: Hech Qaysi Bazada Bo'lmagan Tur Ham ('NO BASE / STORED ONLY')",
    "story": "3-tarmoq sifatida `aircraft_type` da bor, lekin na `LHR` da, na `MAN` da bo'lmagan (masalan `B739`, `B744`) turlarni `'NEITHER BASE'` tegida qo'shing!",
    "taskUz": "`'BOTH BASES'`, `'HEATHROW ONLY'` va `'NEITHER BASE'` (`aircraft_type EXCEPT (LHR UNION MAN)`) tarmoqlarini `UNION ALL` bilan `basing, type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'NEITHER BASE' FROM (SELECT type_code FROM aircraft_type EXCEPT (SELECT type_code FROM aircraft WHERE home_base = 'LHR' UNION SELECT type_code FROM aircraft WHERE home_base = 'MAN')) n JOIN aircraft_type t ON t.type_code = n.type_code ORDER BY basing, type_code",
    "hint": "Uchinchi tarmoqda `aircraft_type EXCEPT (LHR UNION MAN)` yozing.",
    "tags": [
      "MOCK_Q8_DRILL",
      "UNION_ALL_3"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'NEITHER BASE' FROM (SELECT type_code FROM aircraft_type EXCEPT (SELECT type_code FROM aircraft WHERE home_base = 'LHR' UNION SELECT type_code FROM aircraft WHERE home_base = 'MAN')) n JOIN aircraft_type t ON t.type_code = n.type_code ORDER BY basing, type_code"
    ],
    "task": "`'BOTH BASES'`, `'HEATHROW ONLY'` va `'NEITHER BASE'` (`aircraft_type EXCEPT (LHR UNION MAN)`) tarmoqlarini `UNION ALL` bilan `basing, type_code` chiqaring.",
    "explanation": "Uchinchi tarmoqda `aircraft_type EXCEPT (LHR UNION MAN)` yozing."
  },
  {
    "id": 390,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #5: CTE (WITH) Bilan LHR vs MAN",
    "story": "Subquery o'rniga `WITH lhr_types AS (...), man_types AS (...)` CTE laridan foydalanib Mock Q8 ni yozing.",
    "taskUz": "`WITH lhr AS (...), man AS (...)` yordamida Mock Q8 ning barcha 3 ta ustunini (`type_code`, `type_label`, `basing`) `basing, type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "WITH lhr AS (SELECT type_code FROM aircraft WHERE home_base = 'LHR'), man AS (SELECT type_code FROM aircraft WHERE home_base = 'MAN') SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM lhr INTERSECT SELECT type_code FROM man) b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM lhr EXCEPT SELECT type_code FROM man) h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code",
    "hint": "`WITH lhr AS (...), man AS (...)` kodingizni yanada toza qiladi!",
    "tags": [
      "MOCK_Q8_DRILL",
      "CTE"
    ],
    "solutions": [
      "WITH lhr AS (SELECT type_code FROM aircraft WHERE home_base = 'LHR'), man AS (SELECT type_code FROM aircraft WHERE home_base = 'MAN') SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM lhr INTERSECT SELECT type_code FROM man) b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM lhr EXCEPT SELECT type_code FROM man) h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code"
    ],
    "task": "`WITH lhr AS (...), man AS (...)` yordamida Mock Q8 ning barcha 3 ta ustunini (`type_code`, `type_label`, `basing`) `basing, type_code` chiqaring.",
    "explanation": "`WITH lhr AS (...), man AS (...)` kodingizni yanada toza qiladi!"
  },
  {
    "id": 391,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #6: Boeing Turlari Uchun LHR vs MAN",
    "story": "Tashqi `JOIN` dan so'ng `WHERE t.manufacturer = 'Boeing'` filtrini har ikkala tarmoqqa qo'llang.",
    "taskUz": "Faqat `Boeing` turlari uchun Mock Q8 natijasini (`type_code`, `type_label`, `basing`) `basing, type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code WHERE t.manufacturer = 'Boeing' UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code WHERE t.manufacturer = 'Boeing' ORDER BY basing, type_code",
    "hint": "Ikkala tarmoq `WHERE t.manufacturer = 'Boeing'` bilan cheklanadi.",
    "tags": [
      "MOCK_Q8_DRILL",
      "BOEING"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code WHERE t.manufacturer = 'Boeing' UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code WHERE t.manufacturer = 'Boeing' ORDER BY basing, type_code"
    ],
    "task": "Faqat `Boeing` turlari uchun Mock Q8 natijasini (`type_code`, `type_label`, `basing`) `basing, type_code` chiqaring.",
    "explanation": "Ikkala tarmoq `WHERE t.manufacturer = 'Boeing'` bilan cheklanadi."
  },
  {
    "id": 392,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #7: 2015+ Samolyotlar Uchun LHR vs MAN",
    "story": "`delivery_date >= DATE '2015-01-01'` sharti bilan `LHR` va `MAN` turlarini solishtiring.",
    "taskUz": "2015-yildan keyingi samolyotlar bo'yicha Mock Q8 ustunlarini `basing, type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' AND delivery_date >= DATE '2015-01-01' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN' AND delivery_date >= DATE '2015-01-01') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' AND delivery_date >= DATE '2015-01-01' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN' AND delivery_date >= DATE '2015-01-01') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code",
    "hint": "Sana shartini ichki `SELECT` larga qo'shing.",
    "tags": [
      "MOCK_Q8_DRILL",
      "DATE"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' AND delivery_date >= DATE '2015-01-01' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN' AND delivery_date >= DATE '2015-01-01') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' AND delivery_date >= DATE '2015-01-01' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN' AND delivery_date >= DATE '2015-01-01') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code"
    ],
    "task": "2015-yildan keyingi samolyotlar bo'yicha Mock Q8 ustunlarini `basing, type_code` chiqaring.",
    "explanation": "Sana shartini ichki `SELECT` larga qo'shing."
  },
  {
    "id": 393,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #8: Barcha Turlarni Sig'imi Bilan Chiqarish",
    "story": "Mock Q8 ustunlari yoniga samolyotning umumiy sig'imini (`t.seats_economy + t.seats_business AS seats`) ham qo'shing.",
    "taskUz": "`t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `t.seats_economy + t.seats_business AS seats`, `basing` ustunlarini `basing, seats DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, t.seats_economy + t.seats_business AS seats, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', t.seats_economy + t.seats_business, 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, seats DESC",
    "hint": "Ikkala `UNION ALL` tarmog'ida ustunlar soni (4 ta) bir xil bo'lishi shart.",
    "tags": [
      "MOCK_Q8_DRILL",
      "ARITHMETIC"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, t.seats_economy + t.seats_business AS seats, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', t.seats_economy + t.seats_business, 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, seats DESC"
    ],
    "task": "`t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `t.seats_economy + t.seats_business AS seats`, `basing` ustunlarini `basing, seats DESC` chiqaring.",
    "explanation": "Ikkala `UNION ALL` tarmog'ida ustunlar soni (4 ta) bir xil bo'lishi shart."
  },
  {
    "id": 394,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #9: Masofa (`range_km`) Ustuni Bilan",
    "story": "`t.range_km` ustunini qo'shib, `basing, range_km DESC` bo'yicha saralang.",
    "taskUz": "`t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `t.range_km`, `basing` ustunlarini `basing, range_km DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, t.range_km, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', t.range_km, 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, range_km DESC",
    "hint": "Ikkala tarmoqda `t.range_km` ni 3-ustun qiling.",
    "tags": [
      "MOCK_Q8_DRILL",
      "RANGE_KM"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, t.range_km, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', t.range_km, 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, range_km DESC"
    ],
    "task": "`t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `t.range_km`, `basing` ustunlarini `basing, range_km DESC` chiqaring.",
    "explanation": "Ikkala tarmoqda `t.range_km` ni 3-ustun qiling."
  },
  {
    "id": 395,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #10: Teskari Saralash (basing DESC, type_code ASC)",
    "story": "`HEATHROW ONLY` qatorlari yuqorida chiqishi uchun `ORDER BY basing DESC, type_code ASC` yozing.",
    "taskUz": "Mock Q8 so'rovini yozing, faqat `ORDER BY basing DESC, type_code ASC` tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing DESC, type_code ASC",
    "hint": "`ORDER BY basing DESC, type_code ASC`.",
    "tags": [
      "MOCK_Q8_DRILL",
      "ORDER_BY"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing DESC, type_code ASC"
    ],
    "task": "Mock Q8 so'rovini yozing, faqat `ORDER BY basing DESC, type_code ASC` tartibida saralang.",
    "explanation": "`ORDER BY basing DESC, type_code ASC`."
  },
  {
    "id": 396,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #11: LHR vs LGW/MAN Birlashgan To'plam",
    "story": "Heathrow (`'LHR'`) turlarini `'MAN'` va `'LGW'` birlashmasi (`home_base IN ('MAN', 'LGW')`) bilan solishtiring!",
    "taskUz": "`home_base = 'LHR'` ni `home_base IN ('MAN', 'LGW')` bilan `INTERSECT` (`'LHR AND OTHERS'`) va `EXCEPT` (`'LHR EXCLUSIVE'`) qilib `basing, type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'LHR AND OTHERS' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base IN ('MAN', 'LGW')) b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'LHR EXCLUSIVE' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base IN ('MAN', 'LGW')) h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code",
    "hint": "Ikkinchi to'plamda `home_base IN ('MAN', 'LGW')` ishlating.",
    "tags": [
      "MOCK_Q8_DRILL",
      "IN"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'LHR AND OTHERS' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base IN ('MAN', 'LGW')) b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'LHR EXCLUSIVE' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base IN ('MAN', 'LGW')) h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code"
    ],
    "task": "`home_base = 'LHR'` ni `home_base IN ('MAN', 'LGW')` bilan `INTERSECT` (`'LHR AND OTHERS'`) va `EXCEPT` (`'LHR EXCLUSIVE'`) qilib `basing, type_code` chiqaring.",
    "explanation": "Ikkinchi to'plamda `home_base IN ('MAN', 'LGW')` ishlating."
  },
  {
    "id": 397,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #12: Lavozimlar To'plami (LHR vs TAS)",
    "story": "Xodimlarning `job_title` larini `'BOTH HUBS'` (`LHR INTERSECT TAS`) va `'HEATHROW ONLY'` (`LHR EXCEPT TAS`) qilib teglang.",
    "taskUz": "`job_title`, `'BOTH HUBS' AS hub_status` va `'HEATHROW ONLY'` tarmoqlarini `UNION ALL` orqali `hub_status, job_title` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT job_title, 'BOTH HUBS' AS hub_status FROM (SELECT job_title FROM employee WHERE base_airport = 'LHR' INTERSECT SELECT job_title FROM employee WHERE base_airport = 'TAS') b UNION ALL SELECT job_title, 'HEATHROW ONLY' FROM (SELECT job_title FROM employee WHERE base_airport = 'LHR' EXCEPT SELECT job_title FROM employee WHERE base_airport = 'TAS') h ORDER BY hub_status, job_title",
    "hint": "`employee` da `INTERSECT` + `UNION ALL` + `EXCEPT`.",
    "tags": [
      "MOCK_Q8_DRILL",
      "EMPLOYEE"
    ],
    "solutions": [
      "SELECT job_title, 'BOTH HUBS' AS hub_status FROM (SELECT job_title FROM employee WHERE base_airport = 'LHR' INTERSECT SELECT job_title FROM employee WHERE base_airport = 'TAS') b UNION ALL SELECT job_title, 'HEATHROW ONLY' FROM (SELECT job_title FROM employee WHERE base_airport = 'LHR' EXCEPT SELECT job_title FROM employee WHERE base_airport = 'TAS') h ORDER BY hub_status, job_title"
    ],
    "task": "`job_title`, `'BOTH HUBS' AS hub_status` va `'HEATHROW ONLY'` tarmoqlarini `UNION ALL` orqali `hub_status, job_title` chiqaring.",
    "explanation": "`employee` da `INTERSECT` + `UNION ALL` + `EXCEPT`."
  },
  {
    "id": 398,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #13: Bronlar: Ham CONFIRMED Ham CANCELLED Yo'lovchilar vs Faqat CONFIRMED",
    "story": "Faqat `CONFIRMED` (`CONFIRMED EXCEPT CANCELLED`) hamda ikkalasida ham (`INTERSECT`) bor yo'lovchilar sonini ko'ramiz (`LIMIT 15`).",
    "taskUz": "`booking` va `passenger` orqali `p.passenger_id`, `p.last_name`, `'BOTH' AS b_cat` va `'CONFIRMED ONLY'` qatorlarini `b_cat, p.passenger_id LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `booking, passenger`",
    "expectedSql": "SELECT p.passenger_id, p.last_name, 'BOTH' AS b_cat FROM (SELECT passenger_id FROM booking WHERE status = 'CONFIRMED' INTERSECT SELECT passenger_id FROM booking WHERE status = 'CANCELLED') b JOIN passenger p ON p.passenger_id = b.passenger_id UNION ALL SELECT p.passenger_id, p.last_name, 'CONFIRMED ONLY' FROM (SELECT passenger_id FROM booking WHERE status = 'CONFIRMED' EXCEPT SELECT passenger_id FROM booking WHERE status = 'CANCELLED') c JOIN passenger p ON p.passenger_id = c.passenger_id ORDER BY b_cat, passenger_id LIMIT 15",
    "hint": "Ikkala tarmoqni `passenger` bilan JOIN qiling.",
    "tags": [
      "MOCK_Q8_DRILL",
      "BOOKING"
    ],
    "solutions": [
      "SELECT p.passenger_id, p.last_name, 'BOTH' AS b_cat FROM (SELECT passenger_id FROM booking WHERE status = 'CONFIRMED' INTERSECT SELECT passenger_id FROM booking WHERE status = 'CANCELLED') b JOIN passenger p ON p.passenger_id = b.passenger_id UNION ALL SELECT p.passenger_id, p.last_name, 'CONFIRMED ONLY' FROM (SELECT passenger_id FROM booking WHERE status = 'CONFIRMED' EXCEPT SELECT passenger_id FROM booking WHERE status = 'CANCELLED') c JOIN passenger p ON p.passenger_id = c.passenger_id ORDER BY b_cat, passenger_id LIMIT 15"
    ],
    "task": "`booking` va `passenger` orqali `p.passenger_id`, `p.last_name`, `'BOTH' AS b_cat` va `'CONFIRMED ONLY'` qatorlarini `b_cat, p.passenger_id LIMIT 15` chiqaring.",
    "explanation": "Ikkala tarmoqni `passenger` bilan JOIN qiling."
  },
  {
    "id": 399,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Tayyorgarlik #14: Airbus Turlari Uchun LHR vs MAN",
    "story": "Endi faqat `t.manufacturer = 'Airbus'` bo'yicha LHR va MAN ni Mock Q8 formatida chiqaring.",
    "taskUz": "Faqat `Airbus` uchun `t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `basing` (`'BOTH BASES'` / `'HEATHROW ONLY'`) ustunlarini `basing, type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code WHERE t.manufacturer = 'Airbus' UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code WHERE t.manufacturer = 'Airbus' ORDER BY basing, type_code",
    "hint": "`WHERE t.manufacturer = 'Airbus'`.",
    "tags": [
      "MOCK_Q8_DRILL",
      "AIRBUS"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code WHERE t.manufacturer = 'Airbus' UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code WHERE t.manufacturer = 'Airbus' ORDER BY basing, type_code"
    ],
    "task": "Faqat `Airbus` uchun `t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `basing` (`'BOTH BASES'` / `'HEATHROW ONLY'`) ustunlarini `basing, type_code` chiqaring.",
    "explanation": "`WHERE t.manufacturer = 'Airbus'`."
  },
  {
    "id": 400,
    "sector": 8,
    "difficulty": "Sektor 8 • Mock Darajasi",
    "source": "Mock Q8 Prep • W6 Set Operations",
    "title": "Mock Q8 Yakuniy Boss #15: Rasmiy Mock Q8 Rehearsal",
    "story": "Haqiqiy Mock Q8! `INTERSECT`, `EXCEPT`, `UNION ALL`, va `'BOTH BASES'` vs `'HEATHROW ONLY'` yorliqlari bilan `A320 (A320-200)` formati.",
    "taskUz": "To'plam operatorlari yordamida `'LHR'` va `'MAN'` bazalaridagi samolyot turlarini solishtiring: `t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `basing` (`'BOTH BASES'` va `'HEATHROW ONLY'`), tartiblash `basing, type_code`.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code",
    "hint": "Birinchi tarmoq `INTERSECT` (`'BOTH BASES'`), ikkinchi tarmoq `EXCEPT` (`'HEATHROW ONLY'`), o'rtada `UNION ALL`!",
    "tags": [
      "MOCK_Q8_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', 'HEATHROW ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN') h JOIN aircraft_type t ON t.type_code = h.type_code ORDER BY basing, type_code"
    ],
    "task": "To'plam operatorlari yordamida `'LHR'` va `'MAN'` bazalaridagi samolyot turlarini solishtiring: `t.type_code`, `t.type_code || ' (' || t.model || ')' AS type_label`, `basing` (`'BOTH BASES'` va `'HEATHROW ONLY'`), tartiblash `basing, type_code`.",
    "explanation": "Birinchi tarmoq `INTERSECT` (`'BOTH BASES'`), ikkinchi tarmoq `EXCEPT` (`'HEATHROW ONLY'`), o'rtada `UNION ALL`!"
  }
];
  root.QUESTIONS_S8 = list;
  if (typeof module === 'object' && module.exports) {
    module.exports = list;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
