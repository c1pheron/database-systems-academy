/**
 * ============================================================================
 * WIUT 5BUIS009C — SKYLINK POSTGRESQL CLAUSE-BY-CLAUSE EXPLAINER (UZ / RU / EN)
 * ============================================================================
 * Har bir savol (500 prep + 10 rasmiy mock) uchun PostgreSQL so'rovining
 * har bir qismi nima vazifa bajarishini 3 tilda batafsil ochib beradi.
 */
(function (root) {
  "use strict";

  const TABLE_ROLES_I18N = {
    uz: {
      aircraft: "Flotdagi aniq samolyotlar (PK: aircraft_id, FK: type_code, home_base)",
      aircraft_type: "Samolyot modellari katalogi (PK: type_code)",
      employee: "SkyLink xodimlari, maosh va bonuslar (PK: employee_id, FK: base_airport)",
      salary_band: "Lavozim bo'yicha maosh darajalari (PK: band_code)",
      job_applicant: "Ishga nomzodlar ro'yxati (PK: applicant_id)",
      airport: "Aeroportlar ma'lumotnomasi (PK: airport_code, FK: country_code)",
      country: "Davlatlar va mintaqalar (PK: country_code)",
      route: "Parvoz yo'nalishlari (PK: route_id, FK: origin_code -> airport, destination_code -> airport)",
      flight: "Haqiqiy va rejalashtirilgan reyslar (PK: flight_id, FK: route_id, aircraft_id)",
      maintenance_event: "Texnik xizmat hodisalari (PK: maint_id, FK: aircraft_id)",
      crew_assignment: "Ekipaj tayinlovlari (PK: assignment_id, FK: flight_id, employee_id)",
      booking: "Buyurtmalar jadvali (PK: booking_id, FK: passenger_id)",
      ticket: "Chiptalar va tariflar (PK: ticket_id, FK: booking_id, flight_id)",
      passenger: "Yo'lovchilar ma'lumotlari (PK: passenger_id)"
    },
    ru: {
      aircraft: "Борты авиапарка (PK: aircraft_id, FK: type_code, home_base)",
      aircraft_type: "Справочник типов самолётов (PK: type_code)",
      employee: "Сотрудники SkyLink, зарплаты и бонусы (PK: employee_id, FK: base_airport)",
      salary_band: "Вилки окладов по должностям (PK: band_code)",
      job_applicant: "Список кандидатов на работу (PK: applicant_id)",
      airport: "Справочник аэропортов (PK: airport_code, FK: country_code)",
      country: "Страны и регионы (PK: country_code)",
      route: "Маршруты полётов (PK: route_id, FK: origin_code -> airport, destination_code -> airport)",
      flight: "Запланированные и выполненные рейсы (PK: flight_id, FK: route_id, aircraft_id)",
      maintenance_event: "События техобслуживания (PK: maint_id, FK: aircraft_id)",
      crew_assignment: "Назначения экипажей на рейсы (PK: assignment_id, FK: flight_id, employee_id)",
      booking: "Бронирования билетов (PK: booking_id, FK: passenger_id)",
      ticket: "Авиабилеты и тарифы (PK: ticket_id, FK: booking_id, flight_id)",
      passenger: "Данные пассажиров (PK: passenger_id)"
    },
    en: {
      aircraft: "Individual aircraft in the fleet (PK: aircraft_id, FK: type_code, home_base)",
      aircraft_type: "Aircraft model catalogue (PK: type_code)",
      employee: "SkyLink staff, salaries & bonuses (PK: employee_id, FK: base_airport)",
      salary_band: "Salary bands by role (PK: band_code)",
      job_applicant: "Job applicant records (PK: applicant_id)",
      airport: "Airport directory (PK: airport_code, FK: country_code)",
      country: "Countries & regions (PK: country_code)",
      route: "Flight routes (PK: route_id, FK: origin_code -> airport, destination_code -> airport)",
      flight: "Scheduled and actual flights (PK: flight_id, FK: route_id, aircraft_id)",
      maintenance_event: "Maintenance events (PK: maint_id, FK: aircraft_id)",
      crew_assignment: "Flight crew assignments (PK: assignment_id, FK: flight_id, employee_id)",
      booking: "Customer bookings (PK: booking_id, FK: passenger_id)",
      ticket: "Issued flight tickets & fares (PK: ticket_id, FK: booking_id, flight_id)",
      passenger: "Passenger directory (PK: passenger_id)"
    }
  };

  const SECTOR_PITFALLS_I18N = {
    uz: {
      1: [
        "PostgreSQL da sana ayirmasi (`DATE '2026-01-01' - delivery_date`) kunlar sonini (integer) qaytaradi; yilni olish uchun `EXTRACT(YEAR FROM ...)` ishlatiladi.",
        "Sana literalini oddiy satr emas, aniq `DATE '2018-01-01'` formatida yozish xavfsizroq."
      ],
      2: [
        "`AND` operatori `OR` dan ustunroq turadi. `role IN (...) AND (a OR b)` shartida `OR` ni qavs `(...)` ichiga olish majburiy!",
        "`LIKE` katta-kichik harfga sezgir, `ILIKE` esa harf registrini ajratmaydi."
      ],
      3: [
        "`salary + NULL` natijasi `NULL` bo'lib qoladi — shuning uchun `COALESCE(bonus, 0)` shart!",
        "Butun sonli bo'linishdan qochish uchun foiz hisobida `100.0 * ...` yozing."
      ],
      4: [
        "`route` jadvalidagi `origin_code` va `destination_code` uchun `airport` jadvalini ikki marta har xil alias (`airport o`, `airport d`) bilan JOIN qiling.",
        "Vaqt ayirishda `TIMESTAMP - INTERVAL '35 minutes'` ishlatiladi."
      ],
      5: [
        "`LEFT JOIN` da o'ng jadvalga qo'yilgan filtr (`a.home_base = 'LHR'`) `WHERE` ga yozilsa, 0 li qatorlar yo'qoladi! Shart `ON` ichida turishi shart.",
        "`COUNT(*)` NULL qatorni ham `1` deb sanaydi; mosliklar sonini aniq sanash uchun `COUNT(a.aircraft_id)` yozing."
      ],
      6: [
        "`SELECT` dagi agregatsiyalanmagan har bir ustun `GROUP BY` da ko'rsatilishi shart.",
        "`WHERE` guruhlashdan OLDIN, `HAVING` esa guruhlangandan KEYIN filtrlaydi."
      ],
      7: [
        "'O'rtachaga CEO ham kirsin, lekin natijada CEO chiqmasin' talabida `job_title <> 'CEO'` faqat TASHQI `WHERE` da yoziladi, ichki sub-so'rovlarda emas!"
      ],
      8: [
        "`INTERSECT`, `EXCEPT` va `UNION ALL` birlashtirayotgan barcha tarmoqlarda ustunlar soni va turlari mos bo'lishi kerak.",
        "Umumiy `ORDER BY` to'plam amalining eng oxirida yoziladi."
      ],
      9: [
        "`SUM(...) OVER (PARTITION BY ... ORDER BY ...)` da `ROWS UNBOUNDED PRECEDING` yozilmasa, bir xil sanadagi qatorlar bittada qo'shilib ketadi.",
        "Oyna funksiyalari `WHERE` dan keyin ishlaydi."
      ],
      10: [
        "Kompozit B-Tree indeksda tenglik (`=`) ustuni BIRINCHI, oraliq (`>=`, `<`) ustuni IKKINCHI turishi shart (ESR qoidasi).",
        "`SELECT *` yoki past selektivlikdagi ustunda planner `Seq Scan` ni tanlashi mumkin."
      ]
    },
    ru: {
      1: [
        "Разность дат в PostgreSQL (`DATE '2026-01-01' - delivery_date`) возвращает целое число дней; год извлекается через `EXTRACT(YEAR FROM ...)`.",
        "Указывайте литерал даты явно как `DATE '2018-01-01'`."
      ],
      2: [
        "Приоритет `AND` выше `OR`. Заключайте условие `OR` в скобки: `AND (... OR ...)`!",
        "`LIKE` чувствителен к регистру, в отличие от `LOWER(...) LIKE` или `ILIKE`."
      ],
      3: [
        "`salary + NULL` даёт `NULL` — используйте `COALESCE(bonus, 0)`!",
        "Умножайте на `100.0`, чтобы избежать целочисленного деления в PostgreSQL."
      ],
      4: [
        "Подключайте `airport` дважды с разными псевдонимами (`o` и `d`) для `origin_code` и `destination_code`.",
        "Для сдвига времени используйте `TIMESTAMP - INTERVAL '35 minutes'`."
      ],
      5: [
        "Фильтр правой таблицы (`a.home_base = 'LHR'`) в `LEFT JOIN` должен быть в `ON`, иначе `WHERE` превратит его в `INNER JOIN` и удалит строки с `0`!",
        "Используйте `COUNT(a.aircraft_id)` вместо `COUNT(*)`, чтобы строки с `NULL` давали `0`, а не `1`."
      ],
      6: [
        "Все неагрегированные столбцы из `SELECT` должны присутствовать в `GROUP BY`.",
        "`WHERE` фильтрует строки ДО группировки, а `HAVING` — группы ПОСЛЕ агрегации."
      ],
      7: [
        "Чтобы CEO участвовал в расчёте среднего, но не попадал в вывод, пишите `job_title <> 'CEO'` только во ВНЕШНЕМ `WHERE`, а не во внутренних подзапросах."
      ],
      8: [
        "Во всех ветках `INTERSECT`, `EXCEPT`, `UNION ALL` число и типы столбцов должны совпадать.",
        "Общий `ORDER BY` ставится только один раз в самом конце запроса."
      ],
      9: [
        "Обязательно укажите `ROWS UNBOUNDED PRECEDING` в `SUM(...) OVER (...)`, иначе режим `RANGE` по умолчанию суммирует одинаковые даты разом.",
        "Оконные функции вычисляются после фильтрации `WHERE`."
      ],
      10: [
        "В составном B-Tree индексе столбец равенства (`=`) идёт ПЕРВЫМ, а столбец диапазона (`>=`, `<`) — ВТОРЫМ (правило ESR).",
        "При низкой селективности или `SELECT *` планировщик часто предпочитает `Seq Scan`."
      ]
    },
    en: {
      1: [
        "Subtracting two dates in PostgreSQL (`DATE '2026-01-01' - delivery_date`) returns an integer day count; extract the year with `EXTRACT(YEAR FROM ...)`.",
        "Use explicit `DATE 'YYYY-MM-DD'` literals for reliable date comparisons."
      ],
      2: [
        "`AND` binds tighter than `OR`. Always wrap OR conditions in parentheses: `AND (... OR ...)`!",
        "`LIKE` is case-sensitive in PostgreSQL; normalize with `LOWER(...)` or use `ILIKE`."
      ],
      3: [
        "`salary + NULL` evaluates to `NULL` — wrap nullable columns in `COALESCE(bonus, 0)`!",
        "Multiply by `100.0` (float) rather than `100` to avoid integer division truncation."
      ],
      4: [
        "Join `airport` twice with distinct aliases (`airport o` for origin, `airport d` for destination).",
        "Subtract durations using PostgreSQL `INTERVAL` syntax: `- INTERVAL '35 minutes'`."
      ],
      5: [
        "In a `LEFT JOIN`, placing a right-table filter (`a.home_base = 'LHR'`) inside `WHERE` turns it into an `INNER JOIN` and drops zero-count rows — put it in `ON`!",
        "Use `COUNT(a.aircraft_id)` instead of `COUNT(*)` so unmatched `NULL` rows return `0`, not `1`."
      ],
      6: [
        "Every non-aggregated column in `SELECT` must be listed in `GROUP BY`.",
        "`WHERE` filters raw rows BEFORE grouping; `HAVING` filters groups AFTER aggregation."
      ],
      7: [
        "To exclude the CEO from the final list while keeping the CEO in the cohort average, filter `job_title <> 'CEO'` ONLY in the outer `WHERE`, not in the inner correlated subqueries."
      ],
      8: [
        "Every branch combined by `INTERSECT`, `EXCEPT`, or `UNION ALL` must output the exact same number of columns with compatible types.",
        "Place the final `ORDER BY` once at the very end of the combined set query."
      ],
      9: [
        "Specify `ROWS UNBOUNDED PRECEDING` in `SUM(...) OVER (...)`; without it PostgreSQL defaults to `RANGE`, adding tied timestamps together.",
        "Window functions execute after `WHERE` filtering."
      ],
      10: [
        "In a composite B-Tree index, put the equality (`=`) column FIRST and the range (`>=`, `<`) column SECOND (ESR rule).",
        "Low selectivity or `SELECT *` often causes the planner to choose `Seq Scan` over an index scan."
      ]
    }
  };

  const UI_LABELS = {
    uz: {
      header: "📖 <b>Batafsil Texnik Tushuntirish</b>",
      sector: "Sektor",
      question: "Savol",
      coreLogic: "Asosiy Mantiq:",
      sec1: "1. So'rovning Har Bir Qismi Nima Vazifa Bajaradi:",
      sec2: "2. Funksiyalar va Operatorlar Izohi:",
      sec3: "3. Imtihonda Ehtiyot Bo'lish Kerak Bo'lgan Nuqtalar:",
      execOrder: "<strong>PostgreSQL Ijro Tartibi:</strong> <code>FROM / JOIN</code> → <code>WHERE</code> → <code>GROUP BY</code> → <code>HAVING</code> → <code>SELECT / OVER()</code> → <code>ORDER BY</code> → <code>LIMIT</code>",
      leftNote: "<strong>Eslatma:</strong> <code>LEFT JOIN</code> chap jadvaldagi barcha qatorlarni (moslik topilmasa ham <code>NULL</code> bilan) saqlab qoladi.",
      whereDesc: "Qatorlarni guruhlashdan OLDIN tekshirib, faqat shartga mos keladigan satrlarni qoldiradi.",
      notExists: " <code>NOT EXISTS</code> — bog'liq qator mavjud emasligini tekshiradi.",
      isNull: " <code>IS NULL</code> — qiymati bo'sh satrlarni ushlaydi.",
      isNotNull: " <code>IS NOT NULL</code> — bo'sh bo'lmagan qiymatlarni ajratadi.",
      inList: " <code>IN (...)</code> — ro'yxatdagi qiymatlardan biriga tengligini tekshiradi.",
      distinctNote: "<code>DISTINCT</code> bir xil takroriy qatorlarni bittaga qisqartiradi. ",
      selectDesc: "Chiqish jadvalida ko'rinadigan yakuniy ustunlar, formulalar va aliaslarni (<code>AS ...</code>) belgilaydi.",
      groupDesc: "Bir xil qiymatga ega qatorlarni bitta guruhga jamlaydi (<code>COUNT</code>, <code>SUM</code>, <code>AVG</code> shu guruhlar bo'yicha hisoblanadi).",
      havingDesc: "<code>GROUP BY</code> hosil qilgan guruhlarni agregat natijasi bo'yicha keyingi bosqichda filtrlaydi.",
      orderAsc: "o'sish (<code>ASC</code>)",
      orderDesc: "kamayish (<code>DESC</code>)",
      orderDescTpl: (d) => `Yakuniy natijani ${d} tartibida saralaydi.`,
      limitTpl: (n) => `Yakuniy natijadan faqat dastlabki <strong>${n}</strong> ta qatorni qaytaradi.`
    },
    ru: {
      header: "📖 <b>Подробное техническое объяснение</b>",
      sector: "Сектор",
      question: "Вопрос",
      coreLogic: "Основная логика:",
      sec1: "1. Что делает каждая часть SQL-запроса:",
      sec2: "2. Пояснение функций и операторов:",
      sec3: "3. На что обратить внимание на экзамене (ловушки):",
      execOrder: "<strong>Порядок выполнения в PostgreSQL:</strong> <code>FROM / JOIN</code> → <code>WHERE</code> → <code>GROUP BY</code> → <code>HAVING</code> → <code>SELECT / OVER()</code> → <code>ORDER BY</code> → <code>LIMIT</code>",
      leftNote: "<strong>Важно:</strong> <code>LEFT JOIN</code> сохраняет все строки левой таблицы (заполняя <code>NULL</code> при отсутствии пары справа).",
      whereDesc: "Фильтрует строки ДО группировки, оставляя только записи, удовлетворяющие условию.",
      notExists: " <code>NOT EXISTS</code> — проверяет отсутствие связанной строки.",
      isNull: " <code>IS NULL</code> — находит строки с пустым значением.",
      isNotNull: " <code>IS NOT NULL</code> — отбирает непустые значения.",
      inList: " <code>IN (...)</code> — проверяет вхождение в заданный список.",
      distinctNote: "<code>DISTINCT</code> удаляет дублирующиеся строки. ",
      selectDesc: "Определяет итоговые столбцы, вычисляемые формулы и псевдонимы (<code>AS ...</code>) результата.",
      groupDesc: "Объединяет строки с одинаковыми ключами в группы для расчёта агрегатов (<code>COUNT</code>, <code>SUM</code>, <code>AVG</code>).",
      havingDesc: "Фильтрует уже сформированные группы по результату агрегатных функций.",
      orderAsc: "по возрастанию (<code>ASC</code>)",
      orderDesc: "по убыванию (<code>DESC</code>)",
      orderDescTpl: (d) => `Сортирует итоговый результат ${d}.`,
      limitTpl: (n) => `Возвращает только первые <strong>${n}</strong> строк результата.`
    },
    en: {
      header: "📖 <b>Detailed Technical Breakdown</b>",
      sector: "Sector",
      question: "Question",
      coreLogic: "Core Strategy:",
      sec1: "1. What Each Part of the Query Does (Clause-by-Clause):",
      sec2: "2. Functions & Operators Explained:",
      sec3: "3. Common Exam Traps to Watch Out For:",
      execOrder: "<strong>PostgreSQL Execution Order:</strong> <code>FROM / JOIN</code> → <code>WHERE</code> → <code>GROUP BY</code> → <code>HAVING</code> → <code>SELECT / OVER()</code> → <code>ORDER BY</code> → <code>LIMIT</code>",
      leftNote: "<strong>Note:</strong> <code>LEFT JOIN</code> preserves every row from the left table (filling <code>NULL</code> on the right when no match exists).",
      whereDesc: "Filters raw rows BEFORE grouping, keeping only rows matching the predicate.",
      notExists: " <code>NOT EXISTS</code> — verifies that no matching related row exists.",
      isNull: " <code>IS NULL</code> — captures missing/NULL field values.",
      isNotNull: " <code>IS NOT NULL</code> — keeps only rows with non-empty values.",
      inList: " <code>IN (...)</code> — checks membership against a list of values.",
      distinctNote: "<code>DISTINCT</code> removes duplicate output rows. ",
      selectDesc: "Defines the final output columns, computed expressions, and aliases (<code>AS ...</code>).",
      groupDesc: "Collapses rows with identical keys into groups for aggregate calculations (<code>COUNT</code>, <code>SUM</code>, <code>AVG</code>).",
      havingDesc: "Filters the aggregated groups AFTER <code>GROUP BY</code> based on aggregate conditions.",
      orderAsc: "ascending (<code>ASC</code>)",
      orderDesc: "descending (<code>DESC</code>)",
      orderDescTpl: (d) => `Sorts the final result set in ${d} order.`,
      limitTpl: (n) => `Returns only the top <strong>${n}</strong> rows from the sorted output.`
    }
  };

  function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function detectFunctions(sql, lang) {
    const items = [];
    const upper = sql.toUpperCase();
    const isEn = lang === "en";
    const isRu = lang === "ru";

    if (/COALESCE\s*\(/i.test(sql)) {
      items.push(isEn
        ? "<code>COALESCE(a, b)</code> — returns <code>b</code> (e.g. <code>0</code>) when <code>a</code> is <code>NULL</code> so arithmetic stays numeric instead of becoming <code>NULL</code>."
        : isRu
          ? "<code>COALESCE(a, b)</code> — подставляет <code>b</code> (например <code>0</code>), если <code>a</code> равно <code>NULL</code>, защищая вычисления от обнуления в <code>NULL</code>."
          : "<code>COALESCE(a, b)</code> — agar birinchi qiymat <code>NULL</code> bo'lsa, o'rniga <code>b</code> (masalan <code>0</code>) qo'yadi va arifmetikani saqlab qoladi.");
    }
    if (/EXTRACT\s*\(\s*EPOCH/i.test(sql)) {
      items.push(isEn
        ? "<code>EXTRACT(EPOCH FROM t2 - t1) / 60</code> — converts timestamp difference into total seconds and divides by <code>60</code> for minutes."
        : isRu
          ? "<code>EXTRACT(EPOCH FROM t2 - t1) / 60</code> — переводит разницу времени в секунды и делит на <code>60</code> для получения минут."
          : "<code>EXTRACT(EPOCH FROM t2 - t1) / 60</code> — vaqt farqini soniyalarga o'tkazib <code>60</code> ga bo'lish orqali daqiqalarni beradi.");
    } else if (/EXTRACT\s*\(/i.test(sql)) {
      items.push(isEn
        ? "<code>EXTRACT(YEAR/MONTH FROM ...)</code> — pulls the numeric year or month component from a date/timestamp."
        : isRu
          ? "<code>EXTRACT(YEAR/MONTH FROM ...)</code> — извлекает числовой год или месяц из даты/времени."
          : "<code>EXTRACT(YEAR/MONTH FROM ...)</code> — sanadan yil yoki oy raqamini ajratib oladi.");
    }
    if (/TO_CHAR\s*\(/i.test(sql)) {
      items.push(isEn
        ? "<code>TO_CHAR(ts, format)</code> — formats a date/timestamp into a custom string like <code>'DD/MM/YYYY HH24:MI'</code>."
        : isRu
          ? "<code>TO_CHAR(ts, format)</code> — форматирует дату/время в строку заданного шаблона, например <code>'DD/MM/YYYY HH24:MI'</code>."
          : "<code>TO_CHAR(ts, format)</code> — sana/vaqt qiymatini belgilangan matn shabloniga (<code>'DD/MM/YYYY HH24:MI'</code>) o'giradi.");
    }
    if (/INTERVAL\s+'/i.test(sql)) {
      items.push(isEn
        ? "<code>INTERVAL '...'</code> — represents a time span (e.g. <code>- INTERVAL '35 minutes'</code> shifts a timestamp backward by 35 min)."
        : isRu
          ? "<code>INTERVAL '...'</code> — временной интервал (например, <code>- INTERVAL '35 minutes'</code> сдвигает время на 35 минут назад)."
          : "<code>INTERVAL '...'</code> — vaqt oralig'i (masalan <code>- INTERVAL '35 minutes'</code> 35 daqiqa oldingi vaqtni beradi).");
    }
    if (/ROUND\s*\(/i.test(sql)) {
      items.push(isEn
        ? "<code>ROUND(val, n)</code> — rounds a numeric value to <code>n</code> decimal places."
        : isRu
          ? "<code>ROUND(val, n)</code> — округляет число до <code>n</code> знаков после запятой."
          : "<code>ROUND(val, n)</code> — sonni verguldan keyin <code>n</code> ta xonagacha yaxlitlaydi.");
    }
    if (/STRING_AGG\s*\(/i.test(sql)) {
      items.push(isEn
        ? "<code>STRING_AGG(col, ', ' ORDER BY ...)</code> — concatenates non-NULL values within each group into a comma-separated string in sorted order."
        : isRu
          ? "<code>STRING_AGG(col, ', ' ORDER BY ...)</code> — объединяет значения внутри группы в строку через запятую в указанном порядке."
          : "<code>STRING_AGG(col, ', ' ORDER BY ...)</code> — guruhdagi qiymatlarni tartiblab bitta vergul bilan ajratilgan matnga yig'adi.");
    }
    if (/CASE\s+WHEN/i.test(sql)) {
      items.push(isEn
        ? "<code>CASE WHEN ... THEN ... ELSE ... END</code> — conditional expression inside SQL queries."
        : isRu
          ? "<code>CASE WHEN ... THEN ... ELSE ... END</code> — условное ветвление (if/else) внутри SQL-выражения."
          : "<code>CASE WHEN ... THEN ... ELSE ... END</code> — SQL ichidagi shartli tarmoqlanish (if/else).");
    }
    if (/(UPPER|LOWER|LEFT|SUBSTRING|LENGTH|TRIM)\s*\(/i.test(sql)) {
      items.push(isEn
        ? "String functions (<code>UPPER</code>, <code>LOWER</code>, <code>LEFT</code>, <code>SUBSTRING</code>, <code>LENGTH</code>) — transform casing, slice prefixes, or measure text length."
        : isRu
          ? "Строковые функции (<code>UPPER</code>, <code>LOWER</code>, <code>LEFT</code>, <code>SUBSTRING</code>, <code>LENGTH</code>) — меняют регистр, извлекают подстроки или считают длину."
          : "Matn funksiyalari (<code>UPPER</code>, <code>LOWER</code>, <code>LEFT</code>, <code>SUBSTRING</code>, <code>LENGTH</code>) — harf registrini o'zgartiradi, bo'lak ajratadi yoki uzunlik o'lchaydi.");
    }
    if (/OVER\s*\(/i.test(sql)) {
      items.push(isEn
        ? "<strong>Window Functions (<code>OVER (...)</code>):</strong> compute aggregates/rankings across related rows without collapsing rows like <code>GROUP BY</code>:"
        : isRu
          ? "<strong>Оконные функции (<code>OVER (...)</code>):</strong> вычисляют агрегаты и рейтинги по окну строк без сжатия строк как <code>GROUP BY</code>:"
          : "<strong>Oyna funksiyalari (<code>OVER (...)</code>):</strong> qatorlarni siqib yubormasdan har bir satr yonida hisob-kitob bajaradi:");
      if (/PARTITION\s+BY/i.test(sql)) {
        items.push(isEn
          ? "&nbsp;&nbsp;• <code>PARTITION BY ...</code> — resets the window calculation for each separate group."
          : isRu
            ? "&nbsp;&nbsp;• <code>PARTITION BY ...</code> — разбивает окно расчёта на независимые группы."
            : "&nbsp;&nbsp;• <code>PARTITION BY ...</code> — hisob oynasini alohida guruhlarga bo'ladi.");
      }
      if (/ROWS\s+UNBOUNDED\s+PRECEDING/i.test(sql)) {
        items.push(isEn
          ? "&nbsp;&nbsp;• <code>ROWS UNBOUNDED PRECEDING</code> — guarantees row-by-row cumulative sum from the start of the partition."
          : isRu
            ? "&nbsp;&nbsp;• <code>ROWS UNBOUNDED PRECEDING</code> — обеспечивает построчный накопительный итог от начала раздела."
            : "&nbsp;&nbsp;• <code>ROWS UNBOUNDED PRECEDING</code> — birinchi qatordan joriy qatorgacha satrma-satr jamlama beradi.");
      }
      if (/RANK\s*\(|DENSE_RANK\s*\(|ROW_NUMBER\s*\(/i.test(sql)) {
        items.push(isEn
          ? "&nbsp;&nbsp;• <code>RANK()</code> / <code>DENSE_RANK()</code> / <code>ROW_NUMBER()</code> — assigns position numbers within each window partition."
          : isRu
            ? "&nbsp;&nbsp;• <code>RANK()</code> / <code>DENSE_RANK()</code> / <code>ROW_NUMBER()</code> — присваивает порядковый ранг внутри окна."
            : "&nbsp;&nbsp;• <code>RANK()</code> / <code>DENSE_RANK()</code> / <code>ROW_NUMBER()</code> — oyna ichidagi reyting o'rnini belgilaydi.");
      }
      if (/LEAD\s*\(|LAG\s*\(/i.test(sql)) {
        items.push(isEn
          ? "&nbsp;&nbsp;• <code>LEAD()</code> / <code>LAG()</code> — peeks at the next or previous row in the partition."
          : isRu
            ? "&nbsp;&nbsp;• <code>LEAD()</code> / <code>LAG()</code> — получает значение следующей или предыдущей строки в окне."
            : "&nbsp;&nbsp;• <code>LEAD()</code> / <code>LAG()</code> — shu guruhdagi keyingi yoki oldingi qator qiymatini oladi.");
      }
      if (/NTILE\s*\(|PERCENT_RANK\s*\(|CUME_DIST\s*\(/i.test(sql)) {
        items.push(isEn
          ? "&nbsp;&nbsp;• <code>NTILE(k)</code> / <code>PERCENT_RANK()</code> / <code>CUME_DIST()</code> — splits rows into <code>k</code> buckets or computes relative/cumulative percentile rank (0 to 1)."
          : isRu
            ? "&nbsp;&nbsp;• <code>NTILE(k)</code> / <code>PERCENT_RANK()</code> / <code>CUME_DIST()</code> — делит строки на <code>k</code> бакетов или вычисляет относительный/кумулятивный ранг от 0 до 1."
            : "&nbsp;&nbsp;• <code>NTILE(k)</code> / <code>PERCENT_RANK()</code> / <code>CUME_DIST()</code> — qatorlarni <code>k</code> ta guruhga bo'ladi yoki 0..1 oralig'ida foiz/yig'ma o'rnini hisoblaydi.");
      }
      if (/FIRST_VALUE\s*\(|LAST_VALUE\s*\(/i.test(sql)) {
        items.push(isEn
          ? "&nbsp;&nbsp;• <code>FIRST_VALUE()</code> / <code>LAST_VALUE()</code> — grabs the first or last value in the window frame (use <code>UNBOUNDED FOLLOWING</code> for true partition end!)."
          : isRu
            ? "&nbsp;&nbsp;• <code>FIRST_VALUE()</code> / <code>LAST_VALUE()</code> — берёт первое/последнее значение фрейма (для <code>LAST_VALUE</code> нужен <code>UNBOUNDED FOLLOWING</code>!)."
            : "&nbsp;&nbsp;• <code>FIRST_VALUE()</code> / <code>LAST_VALUE()</code> — oyna ramkasidagi birinchi yoki oxirgi qiymatni oladi (<code>LAST_VALUE</code> da oxirigacha olish uchun <code>UNBOUNDED FOLLOWING</code> yozing!).");
      }
    }
    if (/^\s*WITH\b/i.test(sql)) {
      items.push(isEn
        ? "<strong>CTE (<code>WITH ... AS (...)</code>):</strong> names readable intermediate steps (or <code>WITH RECURSIVE</code> tree traversal) and allows filtering window columns outside."
        : isRu
          ? "<strong>CTE (<code>WITH ... AS (...)</code>):</strong> оформляет промежуточные шаги (или рекурсивный обход <code>WITH RECURSIVE</code>) и позволяет фильтровать результаты оконных функций."
          : "<strong>CTE (<code>WITH ... AS (...)</code>):</strong> oraliq natijalarni (yoki <code>WITH RECURSIVE</code> daraxt aylanishini) nomlab olish va oyna funksiyasi ustunlarini tashqi <code>WHERE</code> da filtrlash imkonini beradi.");
    }
    if (/COUNT\s*\(\s*\*\s*\)/i.test(sql)) {
      items.push(isEn
        ? "<code>COUNT(*)</code> — counts all rows in the group (including NULLs)."
        : isRu
          ? "<code>COUNT(*)</code> — подсчитывает все строки группы (включая NULL)."
          : "<code>COUNT(*)</code> — guruhdagi barcha qatorlarni (NULL ni ham) sanaydi.");
    }
    if (/COUNT\s*\(\s*[a-z_][a-z0-9_.]*\s*\)/i.test(sql) && !/COUNT\s*\(\s*\*\s*\)/i.test(sql)) {
      items.push(isEn
        ? "<code>COUNT(col)</code> — counts only non-NULL values (essential in <code>LEFT JOIN</code> so unmatched rows return <code>0</code>)."
        : isRu
          ? "<code>COUNT(col)</code> — считает только не-NULL значения (обязательно в <code>LEFT JOIN</code>, чтобы пустые строки давали <code>0</code>)."
          : "<code>COUNT(col)</code> — faqat <code>NULL</code> bo'lmagan qiymatlarni sanaydi (<code>LEFT JOIN</code> da 0 olish uchun shart).");
    }
    if (/100\.0\s*\*/.test(sql)) {
      items.push(isEn
        ? "<code>100.0 * ...</code> — forces floating-point division instead of integer truncation."
        : isRu
          ? "<code>100.0 * ...</code> — обеспечивает вещественное деление вместо усечения до целого."
          : "<code>100.0 * ...</code> — butun son bo'linishi o'rniga aniq o'nlik natija beradi.");
    }
    if (upper.includes("DATE '")) {
      items.push(isEn
        ? "<code>DATE 'YYYY-MM-DD'</code> — explicit PostgreSQL DATE literal."
        : isRu
          ? "<code>DATE 'YYYY-MM-DD'</code> — явный литерал типа DATE в PostgreSQL."
          : "<code>DATE 'YYYY-MM-DD'</code> — aniq DATE tipidagi sana qiymati.");
    }
    return items;
  }

  function splitMainParts(sql, lang) {
    const clean = String(sql || "").trim().replace(/;+\s*$/, "");
    const L = UI_LABELS[lang] || UI_LABELS.uz;
    const roles = TABLE_ROLES_I18N[lang] || TABLE_ROLES_I18N.uz;
    const sections = [];

    if (/^\s*EXPLAIN\b/i.test(clean)) {
      sections.push({
        badge: "EXPLAIN (ANALYZE, BUFFERS)",
        color: "#38bdf8",
        code: clean,
        desc: lang === "en"
          ? "Executes the query (<code>ANALYZE</code>) and prints the chosen scan strategy (<code>Seq Scan</code> vs <code>Bitmap Index Scan</code> / <code>Index Scan</code>), runtime, and buffer page hits (<code>BUFFERS</code>)."
          : lang === "ru"
            ? "Выполняет запрос на практике (<code>ANALYZE</code>) и выводит выбранный метод сканирования (<code>Seq Scan</code> против <code>Bitmap Index Scan</code> / <code>Index Scan</code>), время и буферы памяти (<code>BUFFERS</code>)."
            : "So'rovni amalda bajarib (<code>ANALYZE</code>), rejalashtiruvchi tanlagan skanerlash usulini (<code>Seq Scan</code> vs <code>Bitmap Index Scan</code> / <code>Index Scan</code>), vaqtni va kesh sahifalarini (<code>BUFFERS</code>) ko'rsatadi."
      });
      return sections;
    }

    if (/^\s*CREATE\s+(?:UNIQUE\s+)?INDEX\b/i.test(clean)) {
      const m = clean.match(/^\s*CREATE\s+(UNIQUE\s+)?INDEX\s+([^\s]+)\s+ON\s+([^\s(]+)\s*\(([^)]+)\)(?:\s+WHERE\s+(.+))?/i);
      if (m) {
        const isUq = Boolean(m[1]);
        const idxName = m[2], tbl = m[3], cols = m[4].trim(), wherePart = m[5];
        sections.push({
          badge: isUq ? "CREATE UNIQUE INDEX" : "CREATE INDEX",
          color: "#a78bfa",
          code: clean,
          desc: (lang === "en"
            ? `Creates a B-Tree index <code>${esc(idxName)}</code> on table <code>${esc(tbl)}</code> covering <code>(${esc(cols)})</code>.` +
              (isUq ? " Enforces <strong>uniqueness</strong> on indexed values." : "") +
              (wherePart ? ` <strong>Partial index</strong> limited to rows matching <code>WHERE ${esc(wherePart)}</code>.` : "")
            : lang === "ru"
              ? `Создаёт B-Tree индекс <code>${esc(idxName)}</code> на таблице <code>${esc(tbl)}</code> по столбцам <code>(${esc(cols)})</code>.` +
                (isUq ? " Обеспечивает <strong>уникальность</strong> значений." : "") +
                (wherePart ? ` <strong>Частичный индекс</strong> только для строк, подходящих под <code>WHERE ${esc(wherePart)}</code>.` : "")
              : `<code>${esc(tbl)}</code> jadvalida <code>${esc(idxName)}</code> nomli B-Tree indeks yaratadi: <code>(${esc(cols)})</code>.` +
                (isUq ? " Takroriy qiymat kiritishni taqiqlaydi (<strong>UNIQUE</strong>)." : "") +
                (wherePart ? ` Faqat <code>WHERE ${esc(wherePart)}</code> shartiga mos qatorlarni indekslaydigan <strong>Partial Index</strong>.` : ""))
        });
        if (cols.includes(",")) {
          sections.push({
            badge: lang === "en" ? "COLUMN ORDER (ESR)" : lang === "ru" ? "ПОРЯДОК СТОЛБЦОВ (ESR)" : "USTUN TARTIBI (ESR)",
            color: "#fbbf24",
            code: `(${cols})`,
            desc: lang === "en"
              ? "B-Tree composite indexes follow left-to-right ordering: place the equality (<code>=</code>) column first and the range (<code>&gt;= / &lt;</code>) column second."
              : lang === "ru"
                ? "Составной B-Tree индекс работает слева направо: столбец равенства (<code>=</code>) ставится первым, а диапазона (<code>&gt;= / &lt;</code>) — вторым."
                : "Kompozit B-Tree indeksda chapdan o'ngga qoidasi amal qiladi: avval <code>=</code> ustuni, keyin <code>&gt;= / &lt;</code> oraliq ustuni qo'yiladi."
          });
        }
        return sections;
      }
    }

    if (/^\s*DROP\s+INDEX\b/i.test(clean)) {
      sections.push({
        badge: "DROP INDEX",
        color: "#f87171",
        code: clean,
        desc: lang === "en"
          ? "Removes the named index from the database schema."
          : lang === "ru"
            ? "Удаляет указанный индекс из базы данных."
            : "Ko'rsatilgan indeksni bazadan olib tashlaydi."
      });
      return sections;
    }

    if (/^\s*ANALYZE\b/i.test(clean)) {
      sections.push({
        badge: "ANALYZE",
        color: "#34d399",
        code: clean,
        desc: lang === "en"
          ? "Updates planner table statistics so PostgreSQL estimates row selectivity accurately."
          : lang === "ru"
            ? "Обновляет статистику таблицы для точного расчёта селективности планировщиком."
            : "PostgreSQL rejalashtiruvchisi statistikasini yangilaydi."
      });
      return sections;
    }

    if (/^\s*WITH\b/i.test(clean)) {
      const cteMatch = clean.match(/^\s*WITH\s+([a-z0-9_,\s()]+?)\s+AS\s*\(/i);
      sections.push({
        badge: "1. WITH (CTE)",
        color: "#c084fc",
        code: cteMatch ? `WITH ${cteMatch[1]} AS (...)` : "WITH ... AS (...)",
        desc: lang === "en"
          ? "Defines a temporary named result table (Common Table Expression) before the main query to structure multi-step calculations."
          : lang === "ru"
            ? "Создаёт временную именованную таблицу (CTE) перед основным запросом для разделения сложных расчётов на этапы."
            : "Asosiy so'rovdan oldin vaqtincha nomlangan natija jadvali (CTE) tayyorlaydi."
      });
    }

    if (/\b(INTERSECT|EXCEPT|UNION\s+ALL|UNION)\b/i.test(clean)) {
      const ops = [];
      if (/\bINTERSECT\b/i.test(clean)) ops.push(lang === "en" ? "<code>INTERSECT</code> (common rows)" : lang === "ru" ? "<code>INTERSECT</code> (пересечение)" : "<code>INTERSECT</code> (kesishma)");
      if (/\bEXCEPT\b/i.test(clean)) ops.push(lang === "en" ? "<code>EXCEPT</code> (first minus second)" : lang === "ru" ? "<code>EXCEPT</code> (разность)" : "<code>EXCEPT</code> (ayirma)");
      if (/\bUNION\s+ALL\b/i.test(clean)) ops.push(lang === "en" ? "<code>UNION ALL</code> (combine without deduplication)" : lang === "ru" ? "<code>UNION ALL</code> (объединение всех строк)" : "<code>UNION ALL</code> (hammasini birlashtirish)");
      sections.push({
        badge: "SET OPERATORS",
        color: "#2dd4bf",
        code: ops.map(o => o.replace(/<[^>]+>/g, "")).join(" • "),
        desc: ops.join("; ") + "."
      });
    }

    const fromTables = [];
    const tableRe = /\b(?:FROM|JOIN)\s+([a-z_][a-z0-9_]*)(?:\s+(?:AS\s+)?([a-z_][a-z0-9_]*))?/gi;
    let m;
    while ((m = tableRe.exec(clean)) !== null) {
      const tbl = m[1].toLowerCase();
      if (roles[tbl]) {
        const alias = m[2] && !/^(ON|WHERE|GROUP|ORDER|LEFT|INNER|RIGHT|CROSS|JOIN|HAVING|LIMIT|UNION|INTERSECT|EXCEPT)$/i.test(m[2])
          ? ` (alias: <code>${esc(m[2])}</code>)`
          : "";
        fromTables.push(`• <code>${esc(tbl)}</code>${alias} — ${roles[tbl]}`);
      }
    }
    if (fromTables.length > 0) {
      const hasLeft = /\bLEFT\s+(?:OUTER\s+)?JOIN\b/i.test(clean);
      sections.push({
        badge: hasLeft ? "FROM & LEFT JOIN" : "FROM & JOIN",
        color: "#60a5fa",
        code: clean.match(/\bFROM\b[\s\S]*?(?=\bWHERE\b|\bGROUP\s+BY\b|\bHAVING\b|\bORDER\s+BY\b|\bLIMIT\b|$)/i)?.[0]?.trim() || "",
        desc: fromTables.join("<br>") + (hasLeft ? `<br>${L.leftNote}` : "")
      });
    }

    const whereMatch = clean.match(/\bWHERE\b([\s\S]*?)(?=\bGROUP\s+BY\b|\bHAVING\b|\bORDER\s+BY\b|\bLIMIT\b|\bINTERSECT\b|\bEXCEPT\b|\bUNION\b|$)/i);
    if (whereMatch) {
      const wBody = whereMatch[1].trim();
      let extra = "";
      if (/\bNOT\s+EXISTS\b/i.test(wBody)) extra += L.notExists;
      if (/\bIS\s+NULL\b/i.test(wBody)) extra += L.isNull;
      if (/\bIS\s+NOT\s+NULL\b/i.test(wBody)) extra += L.isNotNull;
      if (/\bIN\s*\(/i.test(wBody)) extra += L.inList;
      sections.push({
        badge: "WHERE",
        color: "#fbbf24",
        code: "WHERE " + wBody,
        desc: L.whereDesc + extra
      });
    }

    const selectMatch = clean.match(/\bSELECT\s+(DISTINCT\s+)?([\s\S]*?)\s+\bFROM\b/i);
    if (selectMatch) {
      sections.push({
        badge: selectMatch[1] ? "SELECT DISTINCT" : "SELECT",
        color: "#34d399",
        code: "SELECT " + (selectMatch[1] ? "DISTINCT " : "") + selectMatch[2].trim(),
        desc: (selectMatch[1] ? L.distinctNote : "") + L.selectDesc
      });
    }

    const grpMatch = clean.match(/\bGROUP\s+BY\b([\s\S]*?)(?=\bHAVING\b|\bORDER\s+BY\b|\bLIMIT\b|$)/i);
    if (grpMatch) {
      sections.push({
        badge: "GROUP BY",
        color: "#fb923c",
        code: "GROUP BY " + grpMatch[1].trim(),
        desc: L.groupDesc
      });
    }
    const havMatch = clean.match(/\bHAVING\b([\s\S]*?)(?=\bORDER\s+BY\b|\bLIMIT\b|$)/i);
    if (havMatch) {
      sections.push({
        badge: "HAVING",
        color: "#f472b6",
        code: "HAVING " + havMatch[1].trim(),
        desc: L.havingDesc
      });
    }

    const ordMatch = clean.match(/\bORDER\s+BY\b([\s\S]*?)(?=\bLIMIT\b|$)/i);
    if (ordMatch) {
      const dirInfo = /\bDESC\b/i.test(ordMatch[1]) ? L.orderDesc : L.orderAsc;
      sections.push({
        badge: "ORDER BY",
        color: "#94a3b8",
        code: "ORDER BY " + ordMatch[1].trim(),
        desc: L.orderDescTpl(dirInfo)
      });
    }
    const limMatch = clean.match(/\bLIMIT\s+(\d+)/i);
    if (limMatch) {
      sections.push({
        badge: "LIMIT",
        color: "#94a3b8",
        code: "LIMIT " + limMatch[1],
        desc: L.limitTpl(limMatch[1])
      });
    }

    return sections;
  }

  function renderExplanationHTML(question, lang = "uz") {
    if (!question) return "";
    const activeLang = ["uz", "ru", "en"].includes(lang) ? lang : "uz";
    const L = UI_LABELS[activeLang];
    const sql = question.expectedSql || "";
    const sector = question.sector || question.id || 1;
    const sections = splitMainParts(sql, activeLang);
    const funcs = detectFunctions(sql, activeLang);
    const pitfalls = (SECTOR_PITFALLS_I18N[activeLang] && SECTOR_PITFALLS_I18N[activeLang][sector]) || [];

    const rawHint = activeLang === "en" ? (question.hintEn || question.hint) : activeLang === "ru" ? (question.hintRu || question.hint) : (question.hint || question.explanation);
    const goalText = (rawHint && rawHint.length > 10) ? rawHint : "";

    let html = `<div class="exp-wrap">`;
    html += `<div class="exp-header">${L.header} <span class="exp-meta">${L.sector} ${sector} • ${L.question} #${question.id}</span></div>`;

    if (goalText) {
      html += `<div class="exp-summary"><strong>${L.coreLogic}</strong> ${esc(goalText).replace(/`([^`]+)`/g, "<code>$1</code>")}</div>`;
    }

    if (sections.length > 0) {
      html += `<div class="exp-section-title">${L.sec1}</div>`;
      html += `<div class="exp-clauses">`;
      sections.forEach(sec => {
        html += `<div class="exp-clause-card" style="border-left: 3px solid ${sec.color};">`;
        html += `<div class="exp-clause-badge" style="color:${sec.color};">${sec.badge}</div>`;
        if (sec.code) html += `<pre class="exp-clause-code">${esc(sec.code)}</pre>`;
        html += `<div class="exp-clause-desc">${sec.desc}</div>`;
        html += `</div>`;
      });
      html += `</div>`;
    }

    if (funcs.length > 0) {
      html += `<div class="exp-section-title">${L.sec2}</div>`;
      html += `<ul class="exp-list">${funcs.map(f => `<li>${f}</li>`).join("")}</ul>`;
    }

    if (pitfalls.length > 0) {
      html += `<div class="exp-section-title">${L.sec3}</div>`;
      html += `<ul class="exp-list exp-pitfalls">${pitfalls.map(p => `<li>${esc(p).replace(/`([^`]+)`/g, "<code>$1</code>")}</li>`).join("")}</ul>`;
    }

    if (!/^\s*(CREATE|DROP|ANALYZE)/i.test(sql)) {
      html += `<div class="exp-exec-order">${L.execOrder}</div>`;
    }

    html += `</div>`;
    return html;
  }

  const API = {
    renderExplanationHTML,
    TABLE_ROLES_I18N,
    TABLE_ROLES: TABLE_ROLES_I18N.uz
  };
  root.SKYLINK_SQL_EXPLAINER = API;
  if (typeof module === "object" && module.exports) {
    module.exports = API;
  }
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
