/**
 * ============================================================================
 * WIUT 5BUIS009C — SKYLINK POSTGRESQL CLAUSE-BY-CLAUSE EXPLAINER
 * ============================================================================
 * Har bir savol (500 tayyorgarlik + 10 rasmiy mock) uchun PostgreSQL
 * so'rovining har bir qismi nima vazifa bajarishini aniq va tushunarli
 * qilib bandma-band ochib beradi.
 */
(function (root) {
  "use strict";

  const TABLE_ROLES = {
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
  };

  const SECTOR_PITFALLS = {
    1: [
      "PostgreSQL da sana ayirmasi (`DATE '2026-01-01' - delivery_date`) kunlar sonini (integer) qaytaradi; yilni olish uchun `EXTRACT(YEAR FROM ...)` ishlatiladi.",
      "Sana literalini `'2018-01-01'` emas, aniq `DATE '2018-01-01'` yoki timestamp formatida yozish xavfsizroq."
    ],
    2: [
      "`AND` operatori `OR` dan kuchliroq (operator precedence). `role IN (...)` yoki `role = ... AND (a OR b)` shartida `OR` ni qavs `(...)` ichiga olish majburiy!",
      "PostgreSQL da `ILIKE` katta-kichik harfni ajratmaydi, `LIKE` esa katta-kichik harfga sezgir (case-sensitive)."
    ],
    3: [
      "SQL da `NULL` bu 'noma'lum', `0` esa 'haqiqiy nol qiymat'. `salary + NULL` natijasi `NULL` bo'lib qoladi — shuning uchun `COALESCE(bonus, 0)` shart!",
      "`bonus / salary` ikki butun son bo'lganda butun bo'lishga aylanib qolmasligi uchun foiz hisobida `100.0 * ...` deb o'nlik kasr ko'rsating."
    ],
    4: [
      "`route` jadvalida `origin_code` va `destination_code` ikkalasi ham `airport` ga ulanadi — shu sababli `airport` jadvalini ikki marta har xil alias bilan (`airport o` va `airport d`) JOIN qilish kerak.",
      "Vaqt ayirishda `TIMESTAMP - INTERVAL '35 minutes'` ishlatiladi, oddiy son ayirib bo'lmaydi."
    ],
    5: [
      "`LEFT JOIN` da o'ng jadvalga qo'yilgan filtr (`a.home_base = 'LHR'`) agar `WHERE` ga yozilsa, `LEFT JOIN` avtomatik `INNER JOIN` ga aylanib 0 li qatorlar yo'qoladi! Filtr `ON` ichida turishi shart.",
      "`COUNT(*)` NULL qatorlarni ham `1` deb sanaydi; haqiqiy bog'langan satrlarni sanash uchun `COUNT(o'ng_jadval.ustun)` yozing."
    ],
    6: [
      "`GROUP BY` ishlatganda `SELECT` dagi har bir agregatsiyalanmagan ustun `GROUP BY` da bo'lishi shart.",
      "`WHERE` guruhlashdan OLDIN satrlarni filtrlaydi, `HAVING` esa guruhlangandan KEYIN agregat natijalarni (`COUNT(*) > 3`, `AVG(...) > ...`) filtrlaydi."
    ],
    7: [
      "Korrelyatsiyali sub-so'rovda ichki so'rov tashqi jadval aliasidan foydalanadi. Agar shart 'o'rtachaga CEO ham kirsin, lekin yakuniy ro'yxatda CEO chiqmasin' desa, `job_title <> 'CEO'` faqat TASHQI `WHERE` da yoziladi, ichki sub-so'rovlarda emas!"
    ],
    8: [
      "`INTERSECT`, `EXCEPT` va `UNION ALL` birlashtirilayotgan barcha tarmoqlarda ustunlar soni va ma'lumot turlari bir xil bo'lishi shart.",
      "`ORDER BY` to'plam amalining eng oxirida yoziladi va birinchi `SELECT` dagi ustun nomlari/aliaslariga murojaat qiladi."
    ],
    9: [
      "`SUM(...) OVER (PARTITION BY ... ORDER BY ...)` da `ROWS UNBOUNDED PRECEDING` yozilmasa, PostgreSQL standart `RANGE` rejimida bir xil sanadagi barcha qatorlarni birdaniga qo'shib yuboradi!",
      "Oyna funksiyalari `WHERE` dan KEYIN bajariladi — shu bois yil/oy/status filtrlari avval `WHERE` da qo'yiladi."
    ],
    10: [
      "Kompozit (ko'p ustunli) B-Tree indeksda tenglik (`=`) bilan qidiriladigan ustun BIRINCHI, oraliq (`>=`, `<`, `BETWEEN`) ustun IKKINCHI qo'yiladi.",
      "`SELECT *` yoki past selektivlikdagi ustunda PostgreSQL ko'pincha indeks o'rniga `Seq Scan` ni afzal ko'radi — buni `EXPLAIN (ANALYZE, BUFFERS)` da tekshirish kerak."
    ]
  };

  function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function detectFunctions(sql) {
    const items = [];
    const upper = sql.toUpperCase();
    if (/COALESCE\s*\(/i.test(sql)) {
      items.push("<code>COALESCE(a, b)</code> — agar birinchi qiymat <code>NULL</code> bo'lsa, uning o'rniga ikkinchi qiymatni (masalan <code>0</code>) qo'yadi va arifmetika <code>NULL</code> ga aylanib ketishini oldini oladi.");
    }
    if (/EXTRACT\s*\(\s*EPOCH/i.test(sql)) {
      items.push("<code>EXTRACT(EPOCH FROM t2 - t1) / 60</code> — ikki vaqt orasidagi farqni soniyalarda olib, <code>60</code> ga bo'lish orqali aniq daqiqaga aylantiradi.");
    } else if (/EXTRACT\s*\(/i.test(sql)) {
      items.push("<code>EXTRACT(YEAR/MONTH/DAY FROM ...)</code> — sanadan kerakli bo'lakni (yil, oy yoki kunni) raqam sifatida ajratib oladi.");
    }
    if (/TO_CHAR\s*\(/i.test(sql)) {
      items.push("<code>TO_CHAR(vaqt, format)</code> — sana/vaqt qiymatini belgilangan matn shabloniga (masalan <code>'DD/MM/YYYY HH24:MI'</code>) o'giradi.");
    }
    if (/INTERVAL\s+'/i.test(sql)) {
      items.push("<code>INTERVAL '...'</code> — vaqt miqdorini bildiradi (masalan <code>- INTERVAL '35 minutes'</code> parvozdan 35 daqiqa oldingi vaqtni hisoblaydi).");
    }
    if (/ROUND\s*\(/i.test(sql)) {
      items.push("<code>ROUND(qiymat, n)</code> — o'nlik sonni verguldan keyin <code>n</code> ta xonagacha yaxlitlaydi.");
    }
    if (/STRING_AGG\s*\(/i.test(sql)) {
      items.push("<code>STRING_AGG(ustun, ', ' ORDER BY ...)</code> — guruh ichidagi barcha qiymatlarni vergul bilan ajratilgan bitta matn qatoriga yig'adi.");
    }
    if (/CASE\s+WHEN/i.test(sql)) {
      items.push("<code>CASE WHEN ... THEN ... ELSE ... END</code> — SQL ichidagi shartli tarmoqlanish (if/else) qiymatlarini hosil qiladi.");
    }
    if (/(UPPER|LOWER|LEFT|SUBSTRING|LENGTH|TRIM)\s*\(/i.test(sql)) {
      items.push("Matn funksiyalari (<code>UPPER</code>, <code>LOWER</code>, <code>LEFT</code>, <code>SUBSTRING</code>, <code>LENGTH</code>) — satr harflarini katta/kichik qilish, bosh harf ajratish yoki uzunligini o'lchash uchun xizmat qiladi.");
    }
    if (/\|\|/.test(sql)) {
      items.push("<code>||</code> — PostgreSQL matnlarni bir-biriga ulash (concatenation) operatori.");
    }
    if (/OVER\s*\(/i.test(sql)) {
      items.push("<strong>Oyna funksiyalari (<code>OVER (...)</code>):</strong> qatorlarni <code>GROUP BY</code> kabi bitta satrga siqib yubormasdan, har bir qator yonida qo'shimcha agregat/reyting hisoblaydi:");
      if (/PARTITION\s+BY/i.test(sql)) {
        items.push("&nbsp;&nbsp;• <code>PARTITION BY ...</code> — hisob-kitob oynasini guruhlarga (masalan, har bir manzil yoki baza bo'yicha) bo'ladi.");
      }
      if (/ROWS\s+UNBOUNDED\s+PRECEDING/i.test(sql)) {
        items.push("&nbsp;&nbsp;• <code>ROWS UNBOUNDED PRECEDING</code> — birinchi qatordan joriy qatorgacha ketma-ket jamlama (running total) ni qat'iy satrma-satr hisoblaydi.");
      }
      if (/RANK\s*\(|DENSE_RANK\s*\(|ROW_NUMBER\s*\(/i.test(sql)) {
        items.push("&nbsp;&nbsp;• <code>RANK()</code> / <code>DENSE_RANK()</code> / <code>ROW_NUMBER()</code> — oyna ichidagi tartib raqami yoki o'rin (reyting) ni beradi.");
      }
      if (/LEAD\s*\(|LAG\s*\(/i.test(sql)) {
        items.push("&nbsp;&nbsp;• <code>LEAD()</code> / <code>LAG()</code> — shu guruh ichidagi keyingi yoki oldingi qator qiymatini qo'shni satrga olib chiqadi.");
      }
    }
    if (/COUNT\s*\(\s*\*\s*\)/i.test(sql)) {
      items.push("<code>COUNT(*)</code> — guruhdagi barcha qatorlarni (hatto ustuni <code>NULL</code> bo'lsa ham) sanaydi.");
    }
    if (/COUNT\s*\(\s*[a-z_][a-z0-9_.]*\s*\)/i.test(sql) && !/COUNT\s*\(\s*\*\s*\)/i.test(sql)) {
      items.push("<code>COUNT(ustun)</code> — faqat shu ustuni <code>NULL</code> bo'lmagan satrlarni sanaydi (`LEFT JOIN` da bo'sh qatorlarni `0` deb ko'rsatish uchun aynan shu yoziladi).");
    }
    if (/100\.0\s*\*/.test(sql)) {
      items.push("<code>100.0 * ...</code> — PostgreSQL da butun son bo'linishi (`integer division`) natija 0 ga tushib qolmasligi uchun kasr ko'paytma beradi.");
    }
    if (upper.includes("DATE '")) {
      items.push("<code>DATE 'YYYY-MM-DD'</code> — sana qiymatini aniq DATE tipida ko'rsatib, sana taqqoslash va ayirish amallarini to'g'ri bajaradi.");
    }
    return items;
  }

  function splitMainParts(sql) {
    const clean = String(sql || "").trim().replace(/;+\s*$/, "");
    const sections = [];

    if (/^\s*EXPLAIN\b/i.test(clean)) {
      sections.push({
        badge: "EXPLAIN (ANALYZE, BUFFERS)",
        color: "#38bdf8",
        code: clean,
        desc: "So'rovni amalda ishga tushirib (<code>ANALYZE</code>), PostgreSQL rejalashtiruvchisi tanlagan skanerlash usulini (<code>Seq Scan</code> vs <code>Bitmap Index Scan</code> / <code>Index Scan</code>), bajarilish vaqtini va keshdan o'qilgan xotira sahifalarini (<code>BUFFERS</code>) ko'rsatadi."
      });
      return sections;
    }

    if (/^\s*CREATE\s+(?:UNIQUE\s+)?INDEX\b/i.test(clean)) {
      const m = clean.match(/^\s*CREATE\s+(UNIQUE\s+)?INDEX\s+([^\s]+)\s+ON\s+([^\s(]+)\s*\(([^)]+)\)(?:\s+WHERE\s+(.+))?/i);
      if (m) {
        const isUq = Boolean(m[1]);
        const idxName = m[2];
        const tbl = m[3];
        const cols = m[4].trim();
        const wherePart = m[5];
        sections.push({
          badge: isUq ? "CREATE UNIQUE INDEX" : "CREATE INDEX",
          color: "#a78bfa",
          code: clean,
          desc: `<code>${esc(tbl)}</code> jadvalida <code>${esc(idxName)}</code> nomli B-Tree indeks yaratadi. Indeks kalitlari tartibi: <code>(${esc(cols)})</code>.` +
            (isUq ? " <strong>UNIQUE</strong> bo'lgani uchun takroriy qiymat kiritishni ham taqiqlaydi." : "") +
            (wherePart ? ` Faqat <code>WHERE ${esc(wherePart)}</code> shartiga mos qatorlarni indekslaydigan <strong>Partial Index</strong>.` : "")
        });
        if (cols.includes(",")) {
          sections.push({
            badge: "USTUN TARTIBI (ESR)",
            color: "#fbbf24",
            code: `(${cols})`,
            desc: "Kompozit B-Tree indeksda chapdan o'ngga qoidasi amal qiladi: avval <code>=</code> (tenglik) ustuni, keyin <code>&gt;= / &lt;</code> (oraliq) ustuni turishi shart. Aks holda planner ikkinchi ustundan samarali foydalana olmaydi."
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
        desc: "Yaratilgan indeksni bazadan olib tashlaydi (indekssiz `Seq Scan` holati bilan solishtirish yoki ortiqcha indeksni tozalash uchun)."
      });
      return sections;
    }

    if (/^\s*ANALYZE\b/i.test(clean)) {
      sections.push({
        badge: "ANALYZE",
        color: "#34d399",
        code: clean,
        desc: "PostgreSQL statistika kollektorini yangilaydi (`pg_statistic` / `pg_class`), shunda Query Planner jadval hajmi va qiymatlar tarqalishini to'g'ri baholab optimal indeksni tanlaydi."
      });
      return sections;
    }

    // CTE check
    if (/^\s*WITH\b/i.test(clean)) {
      const cteMatch = clean.match(/^\s*WITH\s+([a-z0-9_,\s()]+?)\s+AS\s*\(/i);
      sections.push({
        badge: "1. WITH (CTE)",
        color: "#c084fc",
        code: cteMatch ? `WITH ${cteMatch[1]} AS (...)` : "WITH ... AS (...)",
        desc: "Asosiy so'rovdan oldin vaqtincha nomlangan natija jadvali (Common Table Expression) tayyorlaydi. Bu murakkab hisob-kitoblarni ikki bosqichga bo'lib, kodni o'qilishini osonlashtiradi."
      });
    }

    // Set operations
    if (/\b(INTERSECT|EXCEPT|UNION\s+ALL|UNION)\b/i.test(clean)) {
      const ops = [];
      if (/\bINTERSECT\b/i.test(clean)) ops.push("<code>INTERSECT</code> (ikkalasida ham bor elementlar)");
      if (/\bEXCEPT\b/i.test(clean)) ops.push("<code>EXCEPT</code> (birinchisida bor, ikkinchisida yo'q elementlar)");
      if (/\bUNION\s+ALL\b/i.test(clean)) ops.push("<code>UNION ALL</code> (natijalarni dublikat tekshirmasdan bitta ro'yxatga qo'shish)");
      sections.push({
        badge: "SET OPERATORS",
        color: "#2dd4bf",
        code: ops.map(o => o.replace(/<[^>]+>/g, "")).join(" • "),
        desc: `To'plam amallari qo'llanilgan: ${ops.join("; ")}. Har bir tarmoqdan qaytadigan ustunlar soni va turlari mos bo'lishi kerak.`
      });
    }

    // FROM & JOIN
    const fromTables = [];
    const tableRe = /\b(?:FROM|JOIN)\s+([a-z_][a-z0-9_]*)(?:\s+(?:AS\s+)?([a-z_][a-z0-9_]*))?/gi;
    let m;
    while ((m = tableRe.exec(clean)) !== null) {
      const tbl = m[1].toLowerCase();
      if (TABLE_ROLES[tbl]) {
        const alias = m[2] && !/^(ON|WHERE|GROUP|ORDER|LEFT|INNER|RIGHT|CROSS|JOIN|HAVING|LIMIT|UNION|INTERSECT|EXCEPT)$/i.test(m[2])
          ? ` (alias: <code>${esc(m[2])}</code>)`
          : "";
        fromTables.push(`• <code>${esc(tbl)}</code>${alias} — ${TABLE_ROLES[tbl]}`);
      }
    }
    if (fromTables.length > 0) {
      const hasLeft = /\bLEFT\s+(?:OUTER\s+)?JOIN\b/i.test(clean);
      sections.push({
        badge: hasLeft ? "FROM & LEFT JOIN" : "FROM & JOIN",
        color: "#60a5fa",
        code: clean.match(/\bFROM\b[\s\S]*?(?=\bWHERE\b|\bGROUP\s+BY\b|\bHAVING\b|\bORDER\s+BY\b|\bLIMIT\b|$)/i)?.[0]?.trim() || "",
        desc: `Ma'lumot olinadigan jadvallar va ulanishlar:<br>${fromTables.join("<br>")}` +
          (hasLeft ? "<br><strong>Eslatma:</strong> <code>LEFT JOIN</code> chap jadvaldagi barcha qatorlarni (moslik topilmasa ham <code>NULL</code> bilan) saqlab qoladi." : "")
      });
    }

    // WHERE
    const whereMatch = clean.match(/\bWHERE\b([\s\S]*?)(?=\bGROUP\s+BY\b|\bHAVING\b|\bORDER\s+BY\b|\bLIMIT\b|\bINTERSECT\b|\bEXCEPT\b|\bUNION\b|$)/i);
    if (whereMatch) {
      const wBody = whereMatch[1].trim();
      let extra = "";
      if (/\bNOT\s+EXISTS\b/i.test(wBody)) extra += " <code>NOT EXISTS</code> — bog'liq qator mavjud emasligini tekshiradi.";
      if (/\bIS\s+NULL\b/i.test(wBody)) extra += " <code>IS NULL</code> — qiymati bo'sh (kiritilmagan) qatorlarni ushlaydi.";
      if (/\bIS\s+NOT\s+NULL\b/i.test(wBody)) extra += " <code>IS NOT NULL</code> — bo'sh bo'lmagan qiymatlarni ajratadi.";
      if (/\bIN\s*\(/i.test(wBody)) extra += " <code>IN (...)</code> — ro'yxatdagi qiymatlardan biriga tengligini tekshiradi.";
      sections.push({
        badge: "WHERE FILTRI",
        color: "#fbbf24",
        code: "WHERE " + wBody,
        desc: "Qatorlarni guruhlashdan OLDIN tekshirib, faqat shartga mos keladigan satrlarni qoldiradi." + extra
      });
    }

    // SELECT items
    const selectMatch = clean.match(/\bSELECT\s+(DISTINCT\s+)?([\s\S]*?)\s+\bFROM\b/i);
    if (selectMatch) {
      const isDist = Boolean(selectMatch[1]);
      sections.push({
        badge: isDist ? "SELECT DISTINCT" : "SELECT USTUNLARI",
        color: "#34d399",
        code: "SELECT " + (isDist ? "DISTINCT " : "") + selectMatch[2].trim(),
        desc: (isDist ? "<code>DISTINCT</code> bir xil takroriy qatorlarni bittaga qisqartiradi. " : "") +
          "Chiqish jadvalida ko'rinadigan yakuniy ustunlar, formulalar va aliaslarni (<code>AS ...</code>) belgilaydi."
      });
    }

    // GROUP BY / HAVING
    const grpMatch = clean.match(/\bGROUP\s+BY\b([\s\S]*?)(?=\bHAVING\b|\bORDER\s+BY\b|\bLIMIT\b|$)/i);
    if (grpMatch) {
      sections.push({
        badge: "GROUP BY",
        color: "#fb923c",
        code: "GROUP BY " + grpMatch[1].trim(),
        desc: "Bir xil qiymatga ega qatorlarni bitta guruhga jamlaydi (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`, `STRING_AGG` shu guruhlar bo'yicha hisoblanadi)."
      });
    }
    const havMatch = clean.match(/\bHAVING\b([\s\S]*?)(?=\bORDER\s+BY\b|\bLIMIT\b|$)/i);
    if (havMatch) {
      sections.push({
        badge: "HAVING FILTRI",
        color: "#f472b6",
        code: "HAVING " + havMatch[1].trim(),
        desc: "<code>GROUP BY</code> hosil qilgan guruhlarni agregat natijasi (`COUNT`, `AVG`, `SUM`...) bo'yicha keyingi bosqichda filtrlaydi."
      });
    }

    // ORDER BY & LIMIT
    const ordMatch = clean.match(/\bORDER\s+BY\b([\s\S]*?)(?=\bLIMIT\b|$)/i);
    if (ordMatch) {
      const dirInfo = /\bDESC\b/i.test(ordMatch[1]) ? "kamayish (<code>DESC</code>)" : "o'sish (<code>ASC</code>)";
      sections.push({
        badge: "ORDER BY",
        color: "#94a3b8",
        code: "ORDER BY " + ordMatch[1].trim(),
        desc: `Yakuniy natijani ${dirInfo} tartibida saralaydi (imtihonda qatorlar ketma-ketligi aynan shu ustunlarga qarab tekshiriladi).`
      });
    }
    const limMatch = clean.match(/\bLIMIT\s+(\d+)/i);
    if (limMatch) {
      sections.push({
        badge: "LIMIT",
        color: "#94a3b8",
        code: "LIMIT " + limMatch[1],
        desc: `Yakuniy natijadan faqat dastlabki <strong>${limMatch[1]}</strong> ta qatorni qaytaradi.`
      });
    }

    return sections;
  }

  function renderExplanationHTML(question) {
    if (!question) return "";
    const sql = question.expectedSql || "";
    const sector = question.sector || question.id || 1;
    const sections = splitMainParts(sql);
    const funcs = detectFunctions(sql);
    const pitfalls = SECTOR_PITFALLS[sector] || [];

    const goalText = (question.hint && question.hint !== question.explanation)
      ? question.hint
      : (question.explanation && question.explanation.length > 25 ? question.explanation : "");

    let html = `<div class="exp-wrap">`;
    html += `<div class="exp-header">📖 <b>Batafsil Texnik Tushuntirish</b> <span class="exp-meta">Sektor ${sector} • Savol #${question.id}</span></div>`;

    if (goalText) {
      html += `<div class="exp-summary"><strong>Asosiy Mantiq:</strong> ${esc(goalText)}</div>`;
    }

    if (sections.length > 0) {
      html += `<div class="exp-section-title">1. So'rovning Har Bir Qismi Nima Vazifa Bajaradi:</div>`;
      html += `<div class="exp-clauses">`;
      sections.forEach(sec => {
        html += `<div class="exp-clause-card" style="border-left: 3px solid ${sec.color};">`;
        html += `<div class="exp-clause-badge" style="color:${sec.color};">${sec.badge}</div>`;
        if (sec.code) {
          html += `<pre class="exp-clause-code">${esc(sec.code)}</pre>`;
        }
        html += `<div class="exp-clause-desc">${sec.desc}</div>`;
        html += `</div>`;
      });
      html += `</div>`;
    }

    if (funcs.length > 0) {
      html += `<div class="exp-section-title">2. Funksiyalar va Operatorlar Izohi:</div>`;
      html += `<ul class="exp-list">${funcs.map(f => `<li>${f}</li>`).join("")}</ul>`;
    }

    if (pitfalls.length > 0) {
      html += `<div class="exp-section-title">3. Imtihonda Ehtiyot Bo'lish Kerak Bo'lgan Nuqtalar:</div>`;
      html += `<ul class="exp-list exp-pitfalls">${pitfalls.map(p => `<li>${esc(p).replace(/`([^`]+)`/g, "<code>$1</code>")}</li>`).join("")}</ul>`;
    }

    if (!/^\s*(CREATE|DROP|ANALYZE)/i.test(sql)) {
      html += `<div class="exp-exec-order"><strong>PostgreSQL Ijro Tartibi:</strong> <code>FROM / JOIN</code> → <code>WHERE</code> → <code>GROUP BY</code> → <code>HAVING</code> → <code>SELECT / OVER()</code> → <code>ORDER BY</code> → <code>LIMIT</code></div>`;
    }

    html += `</div>`;
    return html;
  }

  const API = { renderExplanationHTML, TABLE_ROLES };
  root.SKYLINK_SQL_EXPLAINER = API;
  if (typeof module === "object" && module.exports) {
    module.exports = API;
  }
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
