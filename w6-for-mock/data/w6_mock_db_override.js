/**
 * WIUT 5BUIS009C — W6 FOR MOCK PRACTICE METADATA (4 SECTORS = 250 PROGRESSIVE QUESTIONS)
 */
(function (root) {
  var db = root.SKYLINK_DB || root.COMPANY_DB;
  if (db) {
    db.sectors = [
      {
        id: 1,
        mockRef: "W6 Part 1 • Non-Correlated Subqueries",
        tabLabel: "S1 • Subqueries (IN/ANY/ALL)",
        tabLabelEn: "S1 • Non-Correlated Subqueries",
        tabLabelRu: "S1 • Подзапросы (IN/ANY/ALL)",
        name: "SEKTOR 1: NON-CORRELATED SUBQUERIES — Scalar, IN, ANY/ALL, NOT IN (NULL) & Derived Tables",
        nameEn: "SECTOR 1: NON-CORRELATED SUBQUERIES — Scalar, IN, ANY/ALL, NOT IN & FROM Derived Tables",
        nameRu: "СЕКТОР 1: НЕКОРРЕЛИРОВАННЫЕ ПОДЗАПРОСЫ — Scalar, IN, ANY/ALL, NOT IN и Derived Tables",
        subtitle: "50 ta savol (1–50) • Osonidan Pro gacha: Scalar, IN/ANY/ALL, NOT IN NULL tuzog'i, SELECT & FROM",
        subtitleEn: "50 Drills (1–50) • Easy to Pro: Scalar, IN/ANY/ALL, NOT IN NULL Trap, SELECT & FROM Subqueries",
        subtitleRu: "50 заданий (1–50) • От простого к профи: Scalar, IN/ANY/ALL, ловушка NULL в NOT IN, SELECT & FROM"
      },
      {
        id: 2,
        mockRef: "W6 Part 2 • Correlated Subqueries",
        tabLabel: "S2 • Correlated & EXISTS",
        tabLabelEn: "S2 • Correlated & EXISTS",
        tabLabelRu: "S2 • Коррелированные & EXISTS",
        name: "SEKTOR 2: CORRELATED SUBQUERIES — EXISTS, NOT EXISTS, Per-Group AVG va Top-N",
        nameEn: "SECTOR 2: CORRELATED SUBQUERIES — EXISTS, NOT EXISTS, Group Averages & Top-N Without LIMIT",
        nameRu: "СЕКТОР 2: КОРРЕЛИРОВАННЫЕ ПОДЗАПРОСЫ — EXISTS, NOT EXISTS, средние по группе и Top-N",
        subtitle: "50 ta savol (51–100) • EXISTS/NOT EXISTS, COALESCE korrelyatsion SELECT va Top-N per group",
        subtitleEn: "50 Drills (51–100) • EXISTS/NOT EXISTS, Correlated SELECT Columns & Top-N Ranking Without LIMIT",
        subtitleRu: "50 заданий (51–100) • EXISTS/NOT EXISTS, коррелированный SELECT и Top-N без LIMIT"
      },
      {
        id: 3,
        mockRef: "W6 Part 3 • Set Operators",
        tabLabel: "S3 • UNION/INTERSECT/EXCEPT",
        tabLabelEn: "S3 • UNION/INTERSECT/EXCEPT",
        tabLabelRu: "S3 • UNION/INTERSECT/EXCEPT",
        name: "SEKTOR 3: SET OPERATORS — UNION, UNION ALL, INTERSECT, EXCEPT va Ustuvorlik",
        nameEn: "SECTOR 3: SET OPERATORS — UNION, UNION ALL, INTERSECT, EXCEPT & Parentheses Precedence",
        nameRu: "СЕКТОР 3: ОПЕРАТОРЫ МНОЖЕСТВ — UNION, UNION ALL, INTERSECT, EXCEPT и приоритет скобок",
        subtitle: "50 ta savol (101–150) • Duplikatlar, Teglar, Kesishma, Ayirma (NULL xavfsiz) va Qavslar",
        subtitleEn: "50 Drills (101–150) • Deduplication, Tagged Unions, Intersections, EXCEPT Anti-Joins & Precedence",
        subtitleRu: "50 заданий (101–150) • Дубликаты, метки, пересечения, EXCEPT Anti-Join и скобки"
      },
      {
        id: 4,
        mockRef: "W6 Part 4 • Master Synthesis",
        tabLabel: "S4 • Hammasi Birgalikda",
        tabLabelEn: "S4 • Master Synthesis",
        tabLabelRu: "S4 • Всё Вместе",
        name: "SEKTOR 4: HAMMASI BIRGALIKDA — JOIN + GROUP BY/HAVING + Subqueries + Set Ops (100 Qs)",
        nameEn: "SECTOR 4: MASTER SYNTHESIS — All W5 & W6 Skills Combined (100 Pro Drills)",
        nameRu: "СЕКТОР 4: МАСТЕР-СИНТЕЗ — Все навыки W5 и W6 вместе (100 профи-заданий)",
        subtitle: "100 ta professional savol (151–250) • 4 bosqichda haqiqiy imtihon cho'qqisigacha",
        subtitleEn: "100 Pro Drills (151–250) • 4 progressive tiers reaching official exam mastery",
        subtitleRu: "100 профи-заданий (151–250) • 4 уровня сложности до уровня реального экзамена"
      }
    ];
    db.officialMockQuestions = [];
  }
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
