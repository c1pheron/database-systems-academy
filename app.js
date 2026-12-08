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
    totalChallenges: 1850,
    totalCapital: 0,
    moduleProgress: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 },
    mockSolved: 0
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
