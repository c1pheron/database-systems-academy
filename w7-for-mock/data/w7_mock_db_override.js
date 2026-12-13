/**
 * WIUT 5BUIS009C — W7 FOR MOCK PRACTICE METADATA (4 SECTORS = 250 PROGRESSIVE QUESTIONS)
 */
(function (root) {
  var db = root.SKYLINK_DB || root.COMPANY_DB;
  if (db) {
    db.sectors = [
      {
        id: 1,
        mockRef: "W7 Part 1 • Window Foundations",
        tabLabel: "S1 • OVER, RANK & NTILE",
        tabLabelEn: "S1 • Window Foundations",
        tabLabelRu: "S1 • Оконные функции",
        name: "SEKTOR 1: WINDOW FOUNDATIONS — OVER, PARTITION, Running Totals, ROW_NUMBER, RANK, DENSE_RANK, NTILE & FIRST/LAST_VALUE",
        nameEn: "SECTOR 1: WINDOW FOUNDATIONS — OVER, PARTITION, Running Totals, Rankings, NTILE & FIRST/LAST_VALUE",
        nameRu: "СЕКТОР 1: ОСНОВЫ ОКОННЫХ ФУНКЦИЙ — OVER, PARTITION, накопительные суммы, ранги, NTILE и FIRST/LAST_VALUE",
        subtitle: "50 ta savol (1–50) • Osonidan Pro gacha: OVER(), ROWS frame, RANK vs DENSE_RANK, NTILE va LAST_VALUE tuzog'i",
        subtitleEn: "50 Drills (1–50) • Easy to Pro: OVER(), ROWS vs RANGE, RANK vs DENSE_RANK, NTILE & LAST_VALUE frame trap",
        subtitleRu: "50 заданий (1–50) • От простого к профи: OVER(), ROWS против RANGE, RANK vs DENSE_RANK, NTILE и ловушка LAST_VALUE"
      },
      {
        id: 2,
        mockRef: "W7 Part 2 • Navigation, Frames & CTEs",
        tabLabel: "S2 • LAG/LEAD & CTE/Rec",
        tabLabelEn: "S2 • Navigation, Frames & CTEs",
        tabLabelRu: "S2 • LAG/LEAD и CTE",
        name: "SEKTOR 2: NAVIGATION, SLIDING FRAMES & CTEs — LAG, LEAD, Moving Averages, WITH, Chained CTE & WITH RECURSIVE",
        nameEn: "SECTOR 2: ROW NAVIGATION, FRAMES & CTEs — LAG/LEAD, Sliding Frames, CTEs, Top-N & Recursive Hierarchies",
        nameRu: "СЕКТОР 2: НАВИГАЦИЯ И CTE — LAG, LEAD, скользящие фреймы, многошаговые CTE и WITH RECURSIVE",
        subtitle: "50 ta savol (51–100) • LAG/LEAD farqlar, 3-qatorlik moving AVG, WHERE rnk<=N va WITH RECURSIVE daraxt",
        subtitleEn: "50 Drills (51–100) • LAG/LEAD Deltas, Moving Averages, CTE Top-N Filtering & Recursive Org Trees",
        subtitleRu: "50 заданий (51–100) • Разности LAG/LEAD, скользящие средние, фильтрация CTE и рекурсивная иерархия"
      },
      {
        id: 3,
        mockRef: "W7 Part 3 • Indexes & EXPLAIN ANALYZE",
        tabLabel: "S3 • Indexes & EXPLAIN",
        tabLabelEn: "S3 • Indexes & EXPLAIN",
        tabLabelRu: "S3 • Индексы & EXPLAIN",
        name: "SEKTOR 3: QUERY OPTIMIZATION — B-Tree, UNIQUE, Composite ESR, Selectivity, Partial Index & EXPLAIN (ANALYZE, BUFFERS)",
        nameEn: "SECTOR 3: QUERY OPTIMIZATION — Single/Unique/Composite ESR Indexes, Selectivity, Partial Indexes & EXPLAIN Plans",
        nameRu: "СЕКТОР 3: ОПТИМИЗАЦИЯ ЗАПРОСОВ — Индексы B-Tree/UNIQUE, порядок ESR, селективность, Partial и EXPLAIN",
        subtitle: "50 ta savol (101–150) • Kompozit ESR qoidasi, selektivlik tuzog'i, Partial WHERE va EXPLAIN (ANALYZE, BUFFERS)",
        subtitleEn: "50 Drills (101–150) • ESR Column Order, Low-Selectivity Traps, Partial WHERE Indexes & EXPLAIN Tuning",
        subtitleRu: "50 заданий (101–150) • Правило ESR, селективность, частичные индексы WHERE и планы EXPLAIN (ANALYZE, BUFFERS)"
      },
      {
        id: 4,
        mockRef: "W7 Part 4 • Exam Q9+Q10 Master Arena",
        tabLabel: "S4 • Hammasi Birgalikda",
        tabLabelEn: "S4 • W7 Master Synthesis",
        tabLabelRu: "S4 • Всё Вместе",
        name: "SEKTOR 4: HAMMASI BIRGALIKDA — Multi-CTE + Window Analytics + Exam Q9 & Q10 Simulations (100 Qs)",
        nameEn: "SECTOR 4: W7 MASTER SYNTHESIS — Multi-CTE Window Pipelines & Full Mock Q9+Q10 Arena (100 Pro Drills)",
        nameRu: "СЕКТОР 4: МАСТЕР-СИНТЕЗ W7 — Цепочки CTE, оконная аналитика и симуляция экзамена Q9+Q10 (100 профи)",
        subtitle: "100 ta professional savol (151–250) • 4 bosqichda haqiqiy imtihon Q9 (12 ball) va Q10 (14 ball) ustasi",
        subtitleEn: "100 Pro Drills (151–250) • 4 progressive tiers reaching 100% Exam Q9 & Q10 mastery",
        subtitleRu: "100 профи-заданий (151–250) • 4 уровня сложности до полного мастерства экзаменационных Q9 и Q10"
      }
    ];
    db.officialMockQuestions = [];
  }
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
