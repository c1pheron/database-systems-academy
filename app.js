// ============================================================================
// DATABASE SYSTEMS ACADEMY — MASTER HUB APPLICATION LOGIC
// Telegram Mini App SDK, 6 ta Modul Natijalarini Sinxronlash va Karyera Tizimi
// ============================================================================

(function () {
  "use strict";

  // Korporativ Karyera Pog'onalari
  const CAREER_LADDER = [
    { threshold: 0,   title: "Kichik Modeler (Junior Modeler)" },
    { threshold: 50,  title: "Konseptual EER Me'mori" },
    { threshold: 150, title: "Relyatsion Sxema Muhandisi" },
    { threshold: 300, title: "Normalizatsiya & Algebra Mutaxassisi" },
    { threshold: 450, title: "Katta SQL So'rovlar Me'mori" },
    { threshold: 600, title: "Tranzaksiyalar & ACID Yetakchisi" },
    { threshold: 750, title: "NoSQL & Taqsimlangan Klaster Eksperti" },
    { threshold: 900, title: "Normalizatsiya & Window Functions Eksperti" },
    { threshold: 1050, title: "NoSQL & MongoDB/Redis Klaster Me'mori" },
    { threshold: 1200, title: "Baza Xavfsizligi & ACID Bosh Arxitektori" },
    { threshold: 1300, title: "Bosh Baza Arxitektori & Hamkor (Penthouse VIP)" }
  ];

  const MODULE_STORAGE_KEYS = {
    1: ["DS_W1_PROGRESS", "ACADEMY_DS_W1_PROGRESS"],
    2: ["DS_W2_PROGRESS", "ACADEMY_DS_W2_PROGRESS"],
    3: ["DS_W3_PROGRESS", "ACADEMY_DS_W3_PROGRESS_V1", "ACADEMY_DS_W3_DDL_PROGRESS_V2"],
    4: ["DS_W4_PROGRESS", "wiut_ds_w4_luxury_hq_v2"],
    5: ["DS_W5_PROGRESS", "wiut_ds_w5_hq_state_v1"],
    6: ["DS_W6_PROGRESS", "wiut_ds_w6_hq_state_v1"],
    7: ["DS_W7_PROGRESS", "wiut_ds_w7_hq_state_v1"],
    8: ["DS_W8_PROGRESS", "wiut_ds_w8_hq_state_v1"],
    9: ["DS_W9_PROGRESS", "wiut_ds_w9_hq_state_v1"]
  };

  // State
  const state = {
    userName: "Ma'lumotlar Me'mori",
    userHandle: "@explorer",
    totalSolved: 0,
    totalChallenges: 3200,
    totalCapital: 0,
    moduleProgress: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 },
    mockSolved: 0,
    mock2Solved: 0,
    w5MockSolved: 0,
    w6MockSolved: 0,
    w7MockSolved: 0,
    realMockSolved: 0
  };

  // 1. Initialize Telegram Mini App SDK
  function initTelegram() {
    if (window.Telegram && window.Telegram.WebApp) {
      const tg = window.Telegram.WebApp;
      try {
        tg.ready();
        tg.expand();

        if (tg.enableClosingConfirmation) tg.enableClosingConfirmation();

        // Luxury Walnut Header & Background colors
        if (tg.setHeaderColor) tg.setHeaderColor("#1b1713");
        if (tg.setBackgroundColor) tg.setBackgroundColor("#151210");

        // Grab user profile
        const user = tg.initDataUnsafe && tg.initDataUnsafe.user;
        if (user) {
          state.userName = user.first_name + (user.last_name ? " " + user.last_name : "");
          state.userHandle = user.username ? "@" + user.username : `ID: ${user.id}`;
        }
      } catch (err) {
        console.warn("Telegram WebApp initialization error:", err);
      }
    }
  }

  // 2. Load Local Storage Progress
  function loadUnifiedProgress() {
    let grandTotalSolved = 0;
    let grandTotalCapital = 0;

    for (let w = 1; w <= 9; w++) {
      const keys = MODULE_STORAGE_KEYS[w];
      let foundData = null;

      for (const k of keys) {
        try {
          const raw = localStorage.getItem(k);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed) {
              foundData = parsed;
              break;
            }
          }
        } catch (e) {}
      }

      if (foundData) {
        let count = 0;
        if (Array.isArray(foundData.solvedIds)) {
          count = foundData.solvedIds.length;
        } else if (foundData.solvedIds && typeof foundData.solvedIds === "object") {
          count = Object.keys(foundData.solvedIds).length;
        } else if (typeof foundData.solvedCount === "number") {
          count = foundData.solvedCount;
        }
        state.moduleProgress[w] = count;
        grandTotalSolved += count;
        grandTotalCapital += (foundData.score || foundData.bonusCapital || foundData.capital || count * 100);
      } else {
        state.moduleProgress[w] = 0;
      }
    }

    // Mock Test (500 Questions)
    let mockSolved = 0;
    try {
      const rawMock = localStorage.getItem("wiut_ds_mock_test_v1");
      if (rawMock) {
        const parsedMock = JSON.parse(rawMock);
        if (parsedMock && Array.isArray(parsedMock.solvedIds)) {
          mockSolved = parsedMock.solvedIds.length;
          grandTotalSolved += mockSolved;
          grandTotalCapital += (parsedMock.capital || mockSolved * 20);
        }
      } else {
        const fallback = parseInt(localStorage.getItem("DS_MOCK_PROGRESS") || "0", 10);
        if (fallback > 0) {
          mockSolved = fallback;
          grandTotalSolved += mockSolved;
          grandTotalCapital += mockSolved * 20;
        }
      }
    } catch (e) {}
    state.mockSolved = mockSolved;

    // Mock Test 2.0 Hard Edition (500 Questions)
    let mock2Solved = 0;
    try {
      const rawMock2 = localStorage.getItem("wiut_ds_mock2_test_v1");
      if (rawMock2) {
        const parsedMock2 = JSON.parse(rawMock2);
        if (parsedMock2 && Array.isArray(parsedMock2.solvedIds)) {
          mock2Solved = parsedMock2.solvedIds.length;
          grandTotalSolved += mock2Solved;
          grandTotalCapital += (parsedMock2.capital || mock2Solved * 20);
        }
      } else {
        const fallback2 = parseInt(localStorage.getItem("DS_MOCK2_PROGRESS") || "0", 10);
        if (fallback2 > 0) {
          mock2Solved = fallback2;
          grandTotalSolved += mock2Solved;
          grandTotalCapital += mock2Solved * 20;
        }
      }
    } catch (e) {}
    state.mock2Solved = mock2Solved;

    // W5 For Mock Practice (250 Questions)
    let w5MockSolved = 0;
    try {
      const rawW5 = localStorage.getItem("wiut_ds_w5_for_mock_v1");
      if (rawW5) {
        const parsedW5 = JSON.parse(rawW5);
        if (parsedW5 && Array.isArray(parsedW5.solvedIds)) {
          w5MockSolved = parsedW5.solvedIds.length;
          grandTotalSolved += w5MockSolved;
          grandTotalCapital += (parsedW5.capital || w5MockSolved * 20);
        }
      } else {
        const fbW5 = parseInt(localStorage.getItem("DS_W5_FOR_MOCK_PROGRESS") || "0", 10);
        if (fbW5 > 0) {
          w5MockSolved = fbW5;
          grandTotalSolved += w5MockSolved;
          grandTotalCapital += w5MockSolved * 20;
        }
      }
    } catch (e) {}
    state.w5MockSolved = w5MockSolved;

    // W6 For Mock Practice (250 Questions)
    let w6MockSolved = 0;
    try {
      const rawW6 = localStorage.getItem("wiut_ds_w6_for_mock_v1");
      if (rawW6) {
        const parsedW6 = JSON.parse(rawW6);
        if (parsedW6 && Array.isArray(parsedW6.solvedIds)) {
          w6MockSolved = parsedW6.solvedIds.length;
          grandTotalSolved += w6MockSolved;
          grandTotalCapital += (parsedW6.capital || w6MockSolved * 20);
        }
      } else {
        const fbW6 = parseInt(localStorage.getItem("DS_W6_FOR_MOCK_PROGRESS") || "0", 10);
        if (fbW6 > 0) {
          w6MockSolved = fbW6;
          grandTotalSolved += w6MockSolved;
          grandTotalCapital += w6MockSolved * 20;
        }
      }
    } catch (e) {}
    state.w6MockSolved = w6MockSolved;

    // W7 For Mock Practice (250 Questions)
    let w7MockSolved = 0;
    try {
      const rawW7 = localStorage.getItem("wiut_ds_w7_for_mock_v1");
      if (rawW7) {
        const parsedW7 = JSON.parse(rawW7);
        if (parsedW7 && Array.isArray(parsedW7.solvedIds)) {
          w7MockSolved = parsedW7.solvedIds.length;
          grandTotalSolved += w7MockSolved;
          grandTotalCapital += (parsedW7.capital || w7MockSolved * 20);
        }
      } else {
        const fbW7 = parseInt(localStorage.getItem("DS_W7_FOR_MOCK_PROGRESS") || "0", 10);
        if (fbW7 > 0) {
          w7MockSolved = fbW7;
          grandTotalSolved += w7MockSolved;
          grandTotalCapital += w7MockSolved * 20;
        }
      }
    } catch (e) {}
    state.w7MockSolved = w7MockSolved;

    // Real Mock Exams (10 Exams x 10 Questions = 100 Questions)
    let realMockSolved = 0;
    try {
      const rawReal = localStorage.getItem("wiut_ds_real_mock_v1");
      if (rawReal) {
        const parsedReal = JSON.parse(rawReal);
        if (parsedReal && Array.isArray(parsedReal.solvedIds)) {
          realMockSolved = parsedReal.solvedIds.length;
          grandTotalSolved += realMockSolved;
          grandTotalCapital += (parsedReal.capital || realMockSolved * 25);
        }
      } else {
        const fbReal = parseInt(localStorage.getItem("DS_REAL_MOCK_PROGRESS") || "0", 10);
        if (fbReal > 0) {
          realMockSolved = fbReal;
          grandTotalSolved += realMockSolved;
          grandTotalCapital += realMockSolved * 25;
        }
      }
    } catch (e) {}
    state.realMockSolved = realMockSolved;

    state.totalSolved = grandTotalSolved;
    state.totalCapital = grandTotalCapital;
  }

  // 3. Compute Career Rank
  function computeCareerRank(solvedCount) {
    let current = CAREER_LADDER[0];
    for (const step of CAREER_LADDER) {
      if (solvedCount >= step.threshold) {
        current = step;
      }
    }
    return current;
  }

  // 4. Update UI Elements
  function renderUI() {
    const elName = document.getElementById("hudUserName");
    const elRank = document.getElementById("hudUserRank");
    const elSolved = document.getElementById("hudSolvedTotal");
    const elXp = document.getElementById("hudXpTotal");
    const elProgressFill = document.getElementById("overallProgressBar");
    const elProgressPercent = document.getElementById("overallProgressPercent");

    const currentRank = computeCareerRank(state.totalSolved);

    if (elName) elName.textContent = state.userName;
    if (elRank) elRank.textContent = currentRank.title;
    if (elSolved) elSolved.textContent = `${state.totalSolved} / ${state.totalChallenges}`;
    const ballSuffix = (window.I18N && window.I18N.t('salary_suffix')) || ' Ball';
    if (elXp) elXp.textContent = `${state.totalCapital.toLocaleString()}${ballSuffix}`;

    const percentage = Math.round((state.totalSolved / state.totalChallenges) * 100);
    if (elProgressFill) elProgressFill.style.width = `${percentage}%`;
    const completedText = (window.I18N && window.I18N.t('portal_progress_completed')) || 'Bajarildi';
    if (elProgressPercent) elProgressPercent.textContent = `${percentage}% ${completedText}`;

    // Per-Module Card Progress
    for (let w = 1; w <= 9; w++) {
      const solved = state.moduleProgress[w] || 0;
      const valEl = document.getElementById(`w${w}ProgressVal`);
      if (valEl) {
        valEl.textContent = `${solved} / 150 (${Math.round((solved / 150) * 100)}%)`;
        if (solved >= 150) {
          valEl.style.color = "#84b89c";
          valEl.textContent = `${completedText} ✓ (150/150)`;
        }
      }
    }

    const mockValEl = document.getElementById("mockProgressVal");
    if (mockValEl) {
      const mSolved = state.mockSolved || 0;
      mockValEl.textContent = `${mSolved} / 500 (${Math.round((mSolved / 500) * 100)}%)`;
      if (mSolved >= 500) {
        mockValEl.style.color = "#84b89c";
        mockValEl.textContent = `${completedText} ✓ (500/500)`;
      }
    }

    // Trilingual Mock Test Card text
    const lang = (window.I18N && window.I18N.getLang && window.I18N.getLang()) || localStorage.getItem("DS_ACADEMY_LANG") || "uz";
    const mockI18n = {
      uz: {
        title: "SkyLink Mock Test Tayyorgarlik (W4–W8)",
        desc: "Rasmiy 5BUIS009C SkyLink Airways (14 jadval) imtihonining 10 ta savoli asosida tuzilgan 10 daraja x 50 bosqich = 500 ta PostgreSQL amaliy mashqi + 10 ta rasmiy Mock simulyatori.",
        btn: "Mock Testga Kirish →"
      },
      ru: {
        title: "Подготовка к SkyLink Mock Test (W4–W8)",
        desc: "500 практических PostgreSQL-задач (10 уровней × 50) + симулятор 10 официальных вопросов экзамена SkyLink Airways (14 таблиц) с подробным разбором каждого оператора.",
        btn: "Перейти к Mock Test →"
      },
      en: {
        title: "SkyLink Mock Test Exam & Prep (W4–W8)",
        desc: "500 graduated PostgreSQL drills (10 levels × 50) + 10 Official SkyLink Airways Mock Exam simulator (14 tables) with detailed clause-by-clause explanations.",
        btn: "Launch Mock Test →"
      }
    };
    const mCopy = mockI18n[lang] || mockI18n.uz;
    const mTitleEl = document.getElementById("mockCardTitle");
    const mDescEl = document.getElementById("mockCardDesc");
    const mBtnEl = document.getElementById("mockCardBtn");
    if (mTitleEl) mTitleEl.textContent = mCopy.title;
    if (mDescEl) mDescEl.textContent = mCopy.desc;
    if (mBtnEl) mBtnEl.textContent = mCopy.btn;

    const mock2ValEl = document.getElementById("mock2ProgressVal");
    if (mock2ValEl) {
      const m2Solved = state.mock2Solved || 0;
      mock2ValEl.textContent = `${m2Solved} / 500 (${Math.round((m2Solved / 500) * 100)}%)`;
      if (m2Solved >= 500) {
        mock2ValEl.style.color = "#84b89c";
        mock2ValEl.textContent = `${completedText} ✓ (500/500)`;
      }
    }

    const mock2I18n = {
      uz: {
        title: "SkyLink Mock Test 2.0 — Qiyin Daraja (W4–W8)",
        desc: "Avvalgisidan qiyinroq 10 daraja × 50 ta chuqur PostgreSQL mashqi (500 savol) + 10 ta murakkab Mock 2.0 rasmiy imtihon simulyatori (CTE, Self-JOIN, Window LAG/Top-N, Partial Index).",
        btn: "Mock 2.0 ga Kirish →"
      },
      ru: {
        title: "SkyLink Mock Test 2.0 — Усложнённый (W4–W8)",
        desc: "500 усложнённых PostgreSQL-заданий (10 уровней × 50) + симулятор 10 сложных вопросов Mock 2.0 (Self-JOIN, симметрические CTE, Top-N & LAG/LEAD, частичные индексы).",
        btn: "Открыть Mock 2.0 →"
      },
      en: {
        title: "SkyLink Mock Test 2.0 — Hard Edition (W4–W8)",
        desc: "500 harder graduated PostgreSQL drills (10 levels × 50) + 10 complex Mock 2.0 Exam Simulator tasks (Self/8-table JOINs, symmetric CTEs, Top-N & LAG deltas, partial indexes).",
        btn: "Launch Mock 2.0 →"
      }
    };
    const m2Copy = mock2I18n[lang] || mock2I18n.uz;
    const m2TitleEl = document.getElementById("mock2CardTitle");
    const m2DescEl = document.getElementById("mock2CardDesc");
    const m2BtnEl = document.getElementById("mock2CardBtn");
    if (m2TitleEl) m2TitleEl.textContent = m2Copy.title;
    if (m2DescEl) m2DescEl.textContent = m2Copy.desc;
    if (m2BtnEl) m2BtnEl.textContent = m2Copy.btn;

    const w5ValEl = document.getElementById("w5MockProgressVal");
    if (w5ValEl) {
      const w5Solved = state.w5MockSolved || 0;
      w5ValEl.textContent = `${w5Solved} / 250 (${Math.round((w5Solved / 250) * 100)}%)`;
      if (w5Solved >= 250) {
        w5ValEl.style.color = "#84b89c";
        w5ValEl.textContent = `${completedText} ✓ (250/250)`;
      }
    }

    const w5MockI18n = {
      uz: {
        title: "W5 For Mock — WHERE vs ON, GROUP BY & HAVING",
        desc: "50 ta WHERE vs ON, 50 ta GROUP BY, 50 ta HAVING va 100 ta barchasi birlashgan (Hammasi Birgalikda) — jami 250 ta osonidan professional darajagacha takrorlanmas PostgreSQL mashqi.",
        btn: "W5 Practice ga Kirish →"
      },
      ru: {
        title: "W5 For Mock — WHERE vs ON, GROUP BY и HAVING",
        desc: "50 заданий WHERE vs ON, 50 GROUP BY, 50 HAVING и 100 комплексных задач (Всё Вместе) — 250 уникальных SQL-упражнений от базового до профи.",
        btn: "Открыть W5 Practice →"
      },
      en: {
        title: "W5 For Mock — WHERE vs ON, GROUP BY & HAVING",
        desc: "50 WHERE vs ON, 50 GROUP BY, 50 HAVING, and 100 combined Master Synthesis drills — 250 unique, progressive PostgreSQL exercises from Easy to Pro.",
        btn: "Launch W5 Practice →"
      }
    };
    const w5Copy = w5MockI18n[lang] || w5MockI18n.uz;
    const w5TitleEl = document.getElementById("w5MockCardTitle");
    const w5DescEl = document.getElementById("w5MockCardDesc");
    const w5BtnEl = document.getElementById("w5MockCardBtn");
    if (w5TitleEl) w5TitleEl.textContent = w5Copy.title;
    if (w5DescEl) w5DescEl.textContent = w5Copy.desc;
    if (w5BtnEl) w5BtnEl.textContent = w5Copy.btn;

    const w6ValEl = document.getElementById("w6MockProgressVal");
    if (w6ValEl) {
      const w6Solved = state.w6MockSolved || 0;
      w6ValEl.textContent = `${w6Solved} / 250 (${Math.round((w6Solved / 250) * 100)}%)`;
      if (w6Solved >= 250) {
        w6ValEl.style.color = "#84b89c";
        w6ValEl.textContent = `${completedText} ✓ (250/250)`;
      }
    }

    const w6MockI18n = {
      uz: {
        title: "W6 For Mock — Subqueries, EXISTS & Set Operators",
        desc: "50 ta Oddiy Subquery, 50 ta Correlated & EXISTS, 50 ta UNION/INTERSECT/EXCEPT va 100 ta barchasi birlashgan (Master Synthesis) — jami 250 ta W6 PostgreSQL mashqi.",
        btn: "W6 Practice ga Kirish →"
      },
      ru: {
        title: "W6 For Mock — Подзапросы, EXISTS и операторы множеств",
        desc: "50 обычных подзапросов, 50 коррелированных и EXISTS, 50 UNION/INTERSECT/EXCEPT и 100 комплексных задач (Master Synthesis) — 250 SQL-упражнений W6.",
        btn: "Открыть W6 Practice →"
      },
      en: {
        title: "W6 For Mock — Subqueries, EXISTS & Set Operators",
        desc: "50 Non-Correlated Subqueries, 50 Correlated & EXISTS, 50 UNION/INTERSECT/EXCEPT, and 100 W6 Master Synthesis drills — 250 progressive PostgreSQL exercises.",
        btn: "Launch W6 Practice →"
      }
    };
    const w6Copy = w6MockI18n[lang] || w6MockI18n.uz;
    const w6TitleEl = document.getElementById("w6MockCardTitle");
    const w6DescEl = document.getElementById("w6MockCardDesc");
    const w6BtnEl = document.getElementById("w6MockCardBtn");
    if (w6TitleEl) w6TitleEl.textContent = w6Copy.title;
    if (w6DescEl) w6DescEl.textContent = w6Copy.desc;
    if (w6BtnEl) w6BtnEl.textContent = w6Copy.btn;

    const w7ValEl = document.getElementById("w7MockProgressVal");
    if (w7ValEl) {
      const w7Solved = state.w7MockSolved || 0;
      w7ValEl.textContent = `${w7Solved} / 250 (${Math.round((w7Solved / 250) * 100)}%)`;
      if (w7Solved >= 250) {
        w7ValEl.style.color = "#84b89c";
        w7ValEl.textContent = `${completedText} ✓ (250/250)`;
      }
    }

    const w7MockI18n = {
      uz: {
        title: "W7 For Mock — Window Functions, CTE & Optimizatsiya",
        desc: "50 ta Oyna Funksiyalari (OVER/RANK/NTILE/LAST_VALUE), 50 ta LAG/LEAD/CTE/Recursive, 50 ta Indekslar/EXPLAIN va 100 ta Master Sintez (Mock Q9 & Q10) — 250 ta W7 PostgreSQL mashqi.",
        btn: "W7 Practice ga Kirish →"
      },
      ru: {
        title: "W7 For Mock — Оконные функции, CTE и Оптимизация",
        desc: "50 оконных функций (OVER/RANK/NTILE/LAST_VALUE), 50 LAG/LEAD/CTE/Рекурсия, 50 индексов/EXPLAIN и 100 задач синтеза (Mock Q9 & Q10) — 250 упражнений W7.",
        btn: "Открыть W7 Practice →"
      },
      en: {
        title: "W7 For Mock — Window Functions, CTEs & Optimization",
        desc: "50 Window Foundations, 50 LAG/LEAD/CTEs/Recursive, 50 Indexes/EXPLAIN ANALYZE, and 100 Exam Q9+Q10 Master Synthesis drills — 250 W7 exercises.",
        btn: "Launch W7 Practice →"
      }
    };
    const w7Copy = w7MockI18n[lang] || w7MockI18n.uz;
    const w7TitleEl = document.getElementById("w7MockCardTitle");
    const w7DescEl = document.getElementById("w7MockCardDesc");
    const w7BtnEl = document.getElementById("w7MockCardBtn");
    if (w7TitleEl) w7TitleEl.textContent = w7Copy.title;
    if (w7DescEl) w7DescEl.textContent = w7Copy.desc;
    if (w7BtnEl) w7BtnEl.textContent = w7Copy.btn;

    const realValEl = document.getElementById("realMockProgressVal");
    if (realValEl) {
      const rSolved = state.realMockSolved || 0;
      realValEl.textContent = `${rSolved} / 100 (${Math.round((rSolved / 100) * 100)}%)`;
      if (rSolved >= 100) {
        realValEl.style.color = "#84b89c";
        realValEl.textContent = `${completedText} ✓ (100/100)`;
      }
    }

    const realMockI18n = {
      uz: {
        title: "Real Mock — 10 ta To'liq Rasmiy Imtihon (EN)",
        desc: "Haqiqiy WIUT 5BUIS009C kompyuter laboratoriyasi imtihoniga mos to'liq ingliz tilidagi 10 ta Mock Test (har birida 10 savol / 100 ball, jami 100 ta masala) va 01:15:00 (1 soat 15 daqiqa) taymer.",
        btn: "Real Mock ga Kirish →"
      },
      ru: {
        title: "Real Mock — 10 Полных Официальных Экзаменов (EN)",
        desc: "10 полноценных экзаменов в стиле WIUT 5BUIS009C на английском языке (по 10 задач / 100 баллов, всего 100 вопросов) с таймером 01:15:00 (1 час 15 минут).",
        btn: "Открыть Real Mock →"
      },
      en: {
        title: "Real Mock — 10 Timed Computer Lab Exams (EN)",
        desc: "10 authentic full-length WIUT 5BUIS009C lab papers in exam English (10 questions / 100 marks each = 100 tasks total) with a 01:15:00 countdown timer.",
        btn: "Launch Real Mock →"
      }
    };
    const rCopy = realMockI18n[lang] || realMockI18n.uz;
    const rTitleEl = document.getElementById("realMockCardTitle");
    const rDescEl = document.getElementById("realMockCardDesc");
    const rBtnEl = document.getElementById("realMockCardBtn");
    if (rTitleEl) rTitleEl.textContent = rCopy.title;
    if (rDescEl) rDescEl.textContent = rCopy.desc;
    if (rBtnEl) rBtnEl.textContent = rCopy.btn;
  }

  function refresh() {
    loadUnifiedProgress();
    renderUI();
  }

  // Initialization on DOM Load
  document.addEventListener("DOMContentLoaded", () => {
    if (window.I18N) {
      window.I18N.init();

      const btnUz = document.getElementById("btnLangUz");
      const btnRu = document.getElementById("btnLangRu");
      const btnEn = document.getElementById("btnLangEn");
      if (btnUz) {
        btnUz.addEventListener("click", function() {
          window.I18N.setLang("uz");
          refresh();
        });
      }
      if (btnRu) {
        btnRu.addEventListener("click", function() {
          window.I18N.setLang("ru");
          refresh();
        });
      }
      if (btnEn) {
        btnEn.addEventListener("click", function() {
          window.I18N.setLang("en");
          refresh();
        });
      }

      window.onLanguageChange = function() {
        refresh();
      };
    }

    initTelegram();
    refresh();

    // Auto-update when returning to tab or when localStorage changes in another tab
    window.addEventListener("focus", refresh);
    window.addEventListener("pageshow", refresh);
    window.addEventListener("storage", refresh);
  });

})();
