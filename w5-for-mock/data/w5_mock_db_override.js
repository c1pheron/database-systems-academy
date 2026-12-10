/**
 * WIUT 5BUIS009C — W5 FOR MOCK PRACTICE METADATA (4 SECTORS = 250 PROGRESSIVE QUESTIONS)
 */
(function (root) {
  var db = root.SKYLINK_DB || root.COMPANY_DB;
  if (db) {
    db.sectors = [
  {
    "id": 1,
    "mockRef": "W5 Part 1 • WHERE vs ON",
    "tabLabel": "S1 • WHERE vs ON",
    "tabLabelEn": "S1 • WHERE vs ON",
    "tabLabelRu": "S1 • WHERE и ON",
    "name": "SEKTOR 1: WHERE vs ON — LEFT JOIN Tuzoqlari va Tashqi Bog'lash",
    "nameEn": "SECTOR 1: WHERE vs ON — Outer Join Preservation & Anti-Joins",
    "nameRu": "СЕКТОР 1: WHERE против ON — LEFT JOIN ловушки и Anti-Join",
    "subtitle": "50 ta savol (1–50) • Osonidan qiyinigacha: ON filtrlari, Anti-Join va Double LEFT JOIN",
    "subtitleEn": "50 Drills (1–50) • Easy to Pro: ON filters, Anti-Joins & Multi-Hop LEFT JOIN",
    "subtitleRu": "50 заданий (1–50) • От простого к профи: фильтры в ON, Anti-Join и двойной LEFT JOIN"
  },
  {
    "id": 2,
    "mockRef": "W5 Part 2 • GROUP BY",
    "tabLabel": "S2 • GROUP BY",
    "tabLabelEn": "S2 • GROUP BY",
    "tabLabelRu": "S2 • GROUP BY",
    "name": "SEKTOR 2: GROUP BY — Agregatsiya, Ko'p O'lcham va Pivot CASE",
    "nameEn": "SECTOR 2: GROUP BY — Aggregation, Expressions & Conditional Pivots",
    "nameRu": "СЕКТОР 2: GROUP BY — Агрегаты, выражения и условные матрицы",
    "subtitle": "50 ta savol (51–100) • Osonidan qiyinigacha: Choraklar, JOIN + GROUP BY va SUM(CASE)",
    "subtitleEn": "50 Drills (51–100) • Easy to Pro: Quarters, Multi-Table Grouping & Ratio Pivots",
    "subtitleRu": "50 заданий (51–100) • От простого к профи: кварталы, JOIN + GROUP BY и доли"
  },
  {
    "id": 3,
    "mockRef": "W5 Part 3 • HAVING",
    "tabLabel": "S3 • HAVING",
    "tabLabelEn": "S3 • HAVING",
    "tabLabelRu": "S3 • HAVING",
    "name": "SEKTOR 3: HAVING — Guruhlar Kesimida Filtrlash va Nisbatlar",
    "nameEn": "SECTOR 3: HAVING — Post-Aggregation Filtering, Spreads & Ratios",
    "nameRu": "СЕКТОР 3: HAVING — Фильтрация групп, разбросы и процентные доли",
    "subtitle": "50 ta savol (101–150) • WHERE vs HAVING farqi, Spread va foiz shartlari",
    "subtitleEn": "50 Drills (101–150) • WHERE vs HAVING traps, NULL counts, spreads & ratios",
    "subtitleRu": "50 заданий (101–150) • Ловушки WHERE vs HAVING, разброс и проценты"
  },
  {
    "id": 4,
    "mockRef": "W5 Part 4 • Master Synthesis",
    "tabLabel": "S4 • Hammasi Birgalikda",
    "tabLabelEn": "S4 • Master Synthesis",
    "tabLabelRu": "S4 • Всё Вместе",
    "name": "SEKTOR 4: HAMMASI BIRGALIKDA — WHERE vs ON + GROUP BY + HAVING",
    "nameEn": "SECTOR 4: MASTER SYNTHESIS — WHERE vs ON + GROUP BY + HAVING (100 Qs)",
    "nameRu": "СЕКТОР 4: МАСТЕР-СИНТЕЗ — WHERE vs ON + GROUP BY + HAVING (100 задач)",
    "subtitle": "100 ta professional savol (151–250) • 4 bosqichda W5 Mock imtihoni cho'qqisigacha",
    "subtitleEn": "100 Pro Drills (151–250) • 4 progressive tiers combining every Week 5 skill",
    "subtitleRu": "100 профи-заданий (151–250) • 4 уровня сложности на стыке всех техник W5"
  }
];
    db.officialMockQuestions = [];
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
