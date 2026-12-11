/**
 * ============================================================================
 * WIUT 5BUIS009C — SKYLINK POSTGRESQL EXAM & MOCK PREP CONTROLLER (game.js)
 * ============================================================================
 * Trilingual (UZ / RU / EN) Exam Interface:
 * Question + PostgreSQL Terminal + Answer & Detailed Explanation Buttons.
 */
(function () {
  "use strict";

  const CFG = (typeof window !== "undefined" && window.MOCK_TEST_CONFIG) || {};
  const STORAGE_KEY = CFG.storageKey || "wiut_ds_mock_test_v1";
  const MOCK_EXAM_KEY = CFG.mockExamKey || "wiut_ds_mock_exam_10_v1";
  const DS_MOCK_PROGRESS_KEY = CFG.progressKey || "DS_MOCK_PROGRESS";
  const LANG_STORAGE_KEY = "DS_ACADEMY_LANG";

  const TABLE_KEYS_META = {
    aircraft: { pk: ["aircraft_id"], fk: ["type_code", "home_base"] },
    aircraft_type: { pk: ["type_code"], fk: [] },
    employee: { pk: ["employee_id"], fk: ["base_airport"] },
    salary_band: { pk: ["band_code"], fk: [] },
    job_applicant: { pk: ["applicant_id"], fk: [] },
    airport: { pk: ["airport_code"], fk: ["country_code"] },
    country: { pk: ["country_code"], fk: [] },
    route: { pk: ["route_id"], fk: ["origin_code", "destination_code"] },
    flight: { pk: ["flight_id"], fk: ["route_id", "aircraft_id"] },
    maintenance_event: { pk: ["maint_id"], fk: ["aircraft_id"] },
    crew_assignment: { pk: ["assignment_id"], fk: ["flight_id", "employee_id"] },
    booking: { pk: ["booking_id"], fk: ["passenger_id"] },
    ticket: { pk: ["ticket_id"], fk: ["booking_id", "flight_id"] },
    passenger: { pk: ["passenger_id"], fk: [] }
  };

  const UI_STRINGS = {
    uz: {
      headerTitle: "WIUT 5BUIS009C • SkyLink Airways PostgreSQL Exam & Mock Prep",
      headerSub: "10 ta Mock Darajasi (Q1–Q10) × 50 mashq = 500 Savol + 10 Rasmiy Imtihon Simulyatori",
      solvedLabelPrep: "Yechilgan:",
      solvedLabelMock: "Rasmiy Mock:",
      scoreLabel: "Mock Ball:",
      btnBack: "← Orqaga",
      btnHub: "🏛 DS Hub",
      btnMockGo: (n, t) => `🎯 Rasmiy ${t} Mock (${n}/${t})`,
      btnMockBack: "📚 500 Tayyorgarlik",
      dict: "Lug'at",
      btnMap: "🗺 Xarita",
      btnReset: "↺ Qayta Boshlash",
      schemaTitle: "🗂 SkyLink Airways Baza Sxemasi (14 Jadval) va Terminal Natijasi",
      resultTab: "📊 Natija",
      prevBtn: "◀ Oldingi",
      nextBtn: "Keyingi ▶",
      shortcutText: "Ctrl+Enter = Tekshirish",
      sqlPlaceholder: "PostgreSQL so'rovingizni shu yerga yozing...",
      btnRun: "▶ Tekshirish (Ctrl+Enter)",
      btnPreview: "👁 Kutilgan Natija",
      btnClear: "🧹 Tozalash",
      btnShowAns: "🔑 Javobni Ko'rish",
      btnHideAns: "🔑 Javobni Yashirish",
      btnShowExp: "📖 Batafsil Tushuntirish",
      btnHideExp: "📖 Tushuntirishni Yopish",
      ansTitle: "🔑 To'g'ri PostgreSQL Yechimi",
      btnCopyAns: "📋 Terminalga Qo'yish",
      btnCloseMap: "✕ Yopish",
      mapSub: "Istalgan savol raqamini bosib o'ting:",
      mapTitleMock: "Rasmiy Mock Imtihon — 10 ta Savol Xaritasi",
      mapTitlePrep: (n) => `Mock Test Tayyorgarlik — Barcha ${n} Ta Savol Xaritasi`,
      mockSubTitle: "Rasmiy WIUT SkyLink Mock Imtihoni (10 ta savol • 100 Marks)",
      mockBannerRef: (id, marks, tbls) => `Rasmiy Mock Imtihon Q${id} (${marks} Marks) • Jadvallar: ${tbls}`,
      mockTotalMarks: (s) => `Jami ball: ${s} / 100`,
      mockQNum: (id) => `Rasmiy Mock Q${id} / 10`,
      prepSubTitle: (name, len) => `${name} (${len} ta mashq)`,
      prepBannerSector: (s, t) => `Sektor: ${s} / ${t}`,
      prepQNum: (id, total) => `Savol #${id} / ${total}`,
      mockTablesPrefix: "Foydalaniladigan jadvallar:",
      taskPrefix: "Topshiriq:",
      confirmResetMock: "Rasmiy 10 ta Mock Imtihon natijalarini noldan boshlashni xohlaysizmi?",
      confirmResetPrep: "Mock Test (500 ta savol) bo'yicha barcha progressni noldan boshlashni xohlaysizmi?",
      rowsWord: "qator",
      previewCut: (m, t) => `Dastlabki ${m} ta qator ko'rsatilmoqda (SQL dvigatelida jami ${t} qator to'liq mavjud).`,
      emptySql: "Iltimos, avval terminalga PostgreSQL so'rovini yozing!",
      sqlErrPrefix: "✖ <b>SQL Xatolik:</b>",
      mockSuccess: (id, marks, isFirst, totalM, rLen) =>
        `✓ <b>To'g'ri! Rasmiy Mock Q${id} (${marks} Marks) muvaffaqiyatli bajarildi.</b>${isFirst ? ` Umumiy Mock balingiz: <b>${totalM} / 100</b>.` : ""} Natija chapdagi <b>📊 Natija</b> oynasida (${rLen} qator) ko'rsatildi.`,
      prepSuccess: (id, solved, total) =>
        `✓ <b>To'g'ri! Savol #${id} muvaffaqiyatli yechildi.</b> (${solved} / ${total})<br><span style="font-size:12px;">Har bir qismning vazifasini ko'rish uchun pastdagi <b>📖 Batafsil Tushuntirish</b> tugmasini bosishingiz mumkin.</span>`,
      mismatchPrefix: "⚠ <b>Natija mos kelmadi:</b>",
      expectedShown: (rLen) => `👁 <b>Kutilgan Natija Jadvali</b> chap tarafdagi <b>📊 Natija</b> oynasida ko'rsatildi (${rLen} ta qator).`,
      copiedMsg: "📋 To'g'ri yechim terminalga qo'yildi. Natijani ko'rish uchun <b>▶ Tekshirish</b> tugmasini bosing.",
      noResultYet: "Hali so'rov bajarilmadi. O'ng tomondagi terminalda SQL yozib <b>▶ Tekshirish</b> tugmasini bosing.",
      resultMetaOk: (n) => `📊 Terminal Natijasi — <strong>${n} ta qator</strong> qaytarildi.`,
      resultMetaWait: "📊 SQL Terminal Natijasi — so'rov bajarilganda natija shu yerda ko'rinadi.",
      zeroRows: "So'rov muvaffaqiyatli bajarildi, lekin <b>0 ta qator</b> qaytarildi.",
      ddlBanner: (n) => `DDL / Planner Catalog Yangilandi (${n} qator)`,
      rowsBanner: (n) => `Natija: ${n} ta qator`
    },
    ru: {
      headerTitle: "WIUT 5BUIS009C • SkyLink Airways PostgreSQL Exam & Mock Prep",
      headerSub: "10 уровней Mock (Q1–Q10) × 50 задач = 500 вопросов + 10 официальных Mock-задач",
      solvedLabelPrep: "Решено:",
      solvedLabelMock: "Офиц. Mock:",
      scoreLabel: "Баллы Mock:",
      btnBack: "← Назад",
      btnHub: "🏛 DS Хаб",
      btnMockGo: (n, t) => `🎯 Офиц. ${t} Mock (${n}/${t})`,
      btnMockBack: "📚 500 Задач",
      dict: "Словарь",
      btnMap: "🗺 Карта",
      btnReset: "↺ Сбросить",
      schemaTitle: "🗂 Схема базы SkyLink Airways (14 таблиц) и результат терминала",
      resultTab: "📊 Результат",
      prevBtn: "◀ Назад",
      nextBtn: "Вперёд ▶",
      shortcutText: "Ctrl+Enter = Проверить",
      sqlPlaceholder: "Введите ваш PostgreSQL-запрос здесь...",
      btnRun: "▶ Проверить (Ctrl+Enter)",
      btnPreview: "👁 Ожидаемый результат",
      btnClear: "🧹 Очистить",
      btnShowAns: "🔑 Показать ответ",
      btnHideAns: "🔑 Скрыть ответ",
      btnShowExp: "📖 Подробное объяснение",
      btnHideExp: "📖 Скрыть объяснение",
      ansTitle: "🔑 Правильное решение PostgreSQL",
      btnCopyAns: "📋 Вставить в терминал",
      btnCloseMap: "✕ Закрыть",
      mapSub: "Нажмите на любой номер вопроса для перехода:",
      mapTitleMock: "Официальный Mock-экзамен — Карта 10 вопросов",
      mapTitlePrep: (n) => `Подготовка к Mock Test — Карта всех ${n} вопросов`,
      mockSubTitle: "Официальный экзамен WIUT SkyLink Mock (10 вопросов • 100 баллов)",
      mockBannerRef: (id, marks, tbls) => `Официальный Mock Q${id} (${marks} баллов) • Таблицы: ${tbls}`,
      mockTotalMarks: (s) => `Набрано баллов: ${s} / 100`,
      mockQNum: (id) => `Офиц. Mock Q${id} / 10`,
      prepSubTitle: (name, len) => `${name} (${len} задач)`,
      prepBannerSector: (s, t) => `Сектор: ${s} / ${t}`,
      prepQNum: (id, total) => `Вопрос #${id} / ${total}`,
      mockTablesPrefix: "Используемые таблицы:",
      taskPrefix: "Задание:",
      confirmResetMock: "Сбросить весь прогресс по 10 официальным вопросам Mock-экзамена?",
      confirmResetPrep: "Сбросить весь прогресс по 500 подготовительным вопросам?",
      rowsWord: "строк",
      previewCut: (m, t) => `Показаны первые ${m} строк (в SQL-движке доступны все ${t} строк).`,
      emptySql: "Пожалуйста, сначала введите SQL-запрос в терминал!",
      sqlErrPrefix: "✖ <b>Ошибка SQL:</b>",
      mockSuccess: (id, marks, isFirst, totalM, rLen) =>
        `✓ <b>Верно! Официальный Mock Q${id} (${marks} баллов) выполнен.</b>${isFirst ? ` Ваш балл: <b>${totalM} / 100</b>.` : ""} Результат показан слева во вкладке <b>📊 Результат</b> (${rLen} строк).`,
      prepSuccess: (id, solved, total) =>
        `✓ <b>Верно! Вопрос #${id} успешно решён.</b> (${solved} / ${total})<br><span style="font-size:12px;">Нажмите <b>📖 Подробное объяснение</b> ниже, чтобы увидеть разбор каждой части запроса.</span>`,
      mismatchPrefix: "⚠ <b>Результат не совпал:</b>",
      expectedShown: (rLen) => `👁 <b>Ожидаемый результат</b> показан слева во вкладке <b>📊 Результат</b> (${rLen} строк).`,
      copiedMsg: "📋 Правильный запрос вставлен в терминал. Нажмите <b>▶ Проверить</b>, чтобы запустить.",
      noResultYet: "Запрос ещё не выполнен. Напишите SQL справа и нажмите <b>▶ Проверить</b>.",
      resultMetaOk: (n) => `📊 Результат терминала — возвращено <strong>${n} строк</strong>.`,
      resultMetaWait: "📊 Результат SQL — таблица появится здесь после выполнения запроса.",
      zeroRows: "Запрос выполнен успешно, но вернул <b>0 строк</b>.",
      ddlBanner: (n) => `DDL / Каталог планировщика обновлён (${n} строк)`,
      rowsBanner: (n) => `Результат: ${n} строк`
    },
    en: {
      headerTitle: "WIUT 5BUIS009C • SkyLink Airways PostgreSQL Exam & Mock Prep",
      headerSub: "10 Mock Levels (Q1–Q10) × 50 Drills = 500 Questions + 10 Official Mock Exam Simulator",
      solvedLabelPrep: "Solved:",
      solvedLabelMock: "Official Mock:",
      scoreLabel: "Mock Score:",
      btnBack: "← Back",
      btnHub: "🏛 DS Hub",
      btnMockGo: (n, t) => `🎯 Official ${t} Mock (${n}/${t})`,
      btnMockBack: "📚 500 Prep Drills",
      dict: "Dictionary",
      btnMap: "🗺 Map",
      btnReset: "↺ Reset",
      schemaTitle: "🗂 SkyLink Airways Database Schema (14 Tables) & Query Result",
      resultTab: "📊 Result",
      prevBtn: "◀ Prev",
      nextBtn: "Next ▶",
      shortcutText: "Ctrl+Enter = Run Check",
      sqlPlaceholder: "Write your PostgreSQL query here...",
      btnRun: "▶ Run Check (Ctrl+Enter)",
      btnPreview: "👁 Expected Result",
      btnClear: "🧹 Clear",
      btnShowAns: "🔑 Show Answer",
      btnHideAns: "🔑 Hide Answer",
      btnShowExp: "📖 Detailed Explanation",
      btnHideExp: "📖 Hide Explanation",
      ansTitle: "🔑 Official PostgreSQL Solution",
      btnCopyAns: "📋 Insert into Terminal",
      btnCloseMap: "✕ Close",
      mapSub: "Click any question number to jump directly:",
      mapTitleMock: "Official Mock Exam — 10 Questions Map",
      mapTitlePrep: (n) => `Mock Test Prep — All ${n} Questions Map`,
      mockSubTitle: "Official WIUT SkyLink Mock Exam (10 Questions • 100 Marks)",
      mockBannerRef: (id, marks, tbls) => `Official Mock Q${id} (${marks} Marks) • Tables: ${tbls}`,
      mockTotalMarks: (s) => `Score: ${s} / 100 Marks`,
      mockQNum: (id) => `Official Mock Q${id} / 10`,
      prepSubTitle: (name, len) => `${name} (${len} drills)`,
      prepBannerSector: (s, t) => `Sector: ${s} / ${t}`,
      prepQNum: (id, total) => `Question #${id} / ${total}`,
      mockTablesPrefix: "Tables used:",
      taskPrefix: "Task:",
      confirmResetMock: "Reset all progress for the 10 Official Mock Exam questions?",
      confirmResetPrep: "Reset all progress across the 500 prep questions?",
      rowsWord: "rows",
      previewCut: (m, t) => `Showing first ${m} rows (all ${t} rows are loaded in the SQL engine).`,
      emptySql: "Please enter a PostgreSQL query in the terminal first!",
      sqlErrPrefix: "✖ <b>SQL Error:</b>",
      mockSuccess: (id, marks, isFirst, totalM, rLen) =>
        `✓ <b>Correct! Official Mock Q${id} (${marks} Marks) passed.</b>${isFirst ? ` Total score: <b>${totalM} / 100</b>.` : ""} Output shown in the <b>📊 Result</b> tab on the left (${rLen} rows).`,
      prepSuccess: (id, solved, total) =>
        `✓ <b>Correct! Question #${id} passed.</b> (${solved} / ${total})<br><span style="font-size:12px;">Click <b>📖 Detailed Explanation</b> below to inspect every clause and trap.</span>`,
      mismatchPrefix: "⚠ <b>Output Mismatch:</b>",
      expectedShown: (rLen) => `👁 <b>Expected Output Table</b> is displayed in the <b>📊 Result</b> tab on the left (${rLen} rows).`,
      copiedMsg: "📋 Solution copied into terminal. Click <b>▶ Run Check</b> to execute it.",
      noResultYet: "No query executed yet. Write SQL on the right and press <b>▶ Run Check</b>.",
      resultMetaOk: (n) => `📊 Terminal Result — returned <strong>${n} rows</strong>.`,
      resultMetaWait: "📊 SQL Terminal Result — query output will appear here.",
      zeroRows: "Query executed successfully, returning <b>0 rows</b>.",
      ddlBanner: (n) => `DDL / Planner Catalog Updated (${n} rows)`,
      rowsBanner: (n) => `Result: ${n} rows`
    }
  };

  let DB = null;
  let SECTORS = [];
  let PREP_QUESTIONS = [];
  let OFFICIAL_MOCK_QUESTIONS = [];
  let ALL_TABLES = {};

  const state = {
    lang: "uz",
    mode: "prep",
    activeSectorId: 1,
    activeQuestionId: 1,
    activeMockQuestionId: 1,
    activeTableTab: "aircraft",
    lastResultSet: null,

    solvedIds: new Set(),
    capital: 0,
    draftSqlByQ: {},

    mockSolvedIds: new Set(),
    mockDraftSqlByQ: {},
    mockScoreMarks: 0,

    timersBySector: {},
    timerIntervalId: null,

    answerOpen: false,
    explainOpen: false
  };

  const DEFAULT_TIMER_SECONDS = CFG.timerSeconds || 4500; // 1 hour 15 minutes (01:15:00)
  const TIMER_STORAGE_KEY = CFG.timerStorageKey || (STORAGE_KEY + "_timers_v1");

  function getSectorTimer(secId) {
    if (!state.timersBySector[secId]) {
      state.timersBySector[secId] = { remainingSec: DEFAULT_TIMER_SECONDS, running: false, touched: false };
    }
    return state.timersBySector[secId];
  }

  function formatTimerHMS(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const pad = n => String(n).padStart(2, "0");
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }

  function loadTimers() {
    if (!CFG.enableTimer) return;
    try {
      const raw = localStorage.getItem(TIMER_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          Object.keys(parsed).forEach(k => {
            const item = parsed[k];
            if (item && typeof item.remainingSec === "number") {
              state.timersBySector[k] = {
                remainingSec: Math.max(0, item.remainingSec),
                running: false,
                touched: !!item.touched
              };
            }
          });
        }
      }
    } catch (e) {}
  }

  function saveTimers() {
    if (!CFG.enableTimer) return;
    try {
      localStorage.setItem(TIMER_STORAGE_KEY, JSON.stringify(state.timersBySector));
    } catch (e) {}
  }

  function renderTimer() {
    const pill = $("examTimerPill");
    if (!pill) return;
    if (!CFG.enableTimer) {
      pill.style.display = "none";
      return;
    }
    pill.style.display = "inline-flex";
    const tObj = getSectorTimer(state.activeSectorId);
    const disp = $("timerDisplay");
    const btnToggle = $("btnTimerToggle");
    if (disp) {
      disp.textContent = tObj.remainingSec > 0 ? formatTimerHMS(tObj.remainingSec) : "00:00:00 TIME UP";
    }
    pill.classList.remove("timer-warn", "timer-danger");
    if (tObj.remainingSec <= 300) {
      pill.classList.add("timer-danger");
    } else if (tObj.remainingSec <= 900) {
      pill.classList.add("timer-warn");
    }
    if (btnToggle) {
      btnToggle.textContent = tObj.running ? "⏸" : "▶";
      btnToggle.title = tObj.running ? "Pause timer" : "Start 01:15:00 timer";
    }
  }

  function stopTimerLoop() {
    if (state.timerIntervalId !== null) {
      clearInterval(state.timerIntervalId);
      state.timerIntervalId = null;
    }
  }

  function ensureTimerRunning() {
    if (!CFG.enableTimer) return;
    const tObj = getSectorTimer(state.activeSectorId);
    if (tObj.remainingSec <= 0 || tObj.running) return;
    tObj.running = true;
    tObj.touched = true;
    if (state.timerIntervalId === null) {
      state.timerIntervalId = setInterval(() => {
        const cur = getSectorTimer(state.activeSectorId);
        if (!cur.running) return;
        if (cur.remainingSec > 0) {
          cur.remainingSec--;
          saveTimers();
          renderTimer();
        } else {
          cur.running = false;
          stopTimerLoop();
          saveTimers();
          renderTimer();
        }
      }, 1000);
    }
    saveTimers();
    renderTimer();
  }

  function toggleSectorTimer() {
    if (!CFG.enableTimer) return;
    const tObj = getSectorTimer(state.activeSectorId);
    if (tObj.running) {
      tObj.running = false;
      tObj.touched = true;
      stopTimerLoop();
      saveTimers();
      renderTimer();
    } else {
      ensureTimerRunning();
    }
  }

  function resetSectorTimer() {
    if (!CFG.enableTimer) return;
    stopTimerLoop();
    state.timersBySector[state.activeSectorId] = {
      remainingSec: DEFAULT_TIMER_SECONDS,
      running: false,
      touched: false
    };
    saveTimers();
    renderTimer();
  }

  function $(id) {
    return document.getElementById(id);
  }

  function t() {
    const base = UI_STRINGS[state.lang] || UI_STRINGS.uz;
    const ov = CFG.uiOverrides && CFG.uiOverrides[state.lang];
    return ov ? Object.assign({}, base, ov) : base;
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInlineBackticks(text) {
    return escapeHtml(text).replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function formatSqlReadable(sql) {
    if (!sql) return "";
    return String(sql)
      .trim()
      .replace(/\s+(FROM|WHERE|GROUP\s+BY|HAVING|ORDER\s+BY|LIMIT|OFFSET|INTERSECT|EXCEPT|UNION\s+ALL|UNION)\b/gi, "\n$1")
      .replace(/\s+((?:LEFT|RIGHT|INNER|CROSS)?\s*(?:OUTER\s+)?JOIN)\b/gi, "\n$1");
  }

  function getLocalizedField(obj, baseKey) {
    if (!obj) return "";
    if (state.lang === "en") return obj[baseKey + "En"] || obj[baseKey] || "";
    if (state.lang === "ru") return obj[baseKey + "Ru"] || obj[baseKey] || "";
    return obj[baseKey] || "";
  }

  function getLocalizedTask(obj) {
    if (!obj) return "";
    if (state.lang === "en") return obj.taskEn || obj.taskUz || obj.task || "";
    if (state.lang === "ru") return obj.taskRu || obj.taskUz || obj.task || "";
    return obj.taskUz || obj.task || "";
  }

  function getCurrentQuestion() {
    if (state.mode === "mock") {
      return OFFICIAL_MOCK_QUESTIONS.find(q => q.id === state.activeMockQuestionId) || OFFICIAL_MOCK_QUESTIONS[0];
    }
    return PREP_QUESTIONS.find(q => q.id === state.activeQuestionId) || PREP_QUESTIONS[0];
  }

  function syncCloudStorage(solvedCount) {
    try {
      const tg = window.Telegram && window.Telegram.WebApp;
      if (tg && tg.CloudStorage) {
        tg.CloudStorage.setItem(DS_MOCK_PROGRESS_KEY, String(solvedCount), function () {});
      }
    } catch (e) {}
  }

  function loadLanguage() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && ["uz", "ru", "en"].includes(saved)) {
        state.lang = saved;
        return;
      }
    } catch (e) {}
    if (window.I18N && typeof window.I18N.getLang === "function") {
      const l = window.I18N.getLang();
      if (["uz", "ru", "en"].includes(l)) state.lang = l;
    }
  }

  function setLanguage(lang) {
    if (!["uz", "ru", "en"].includes(lang)) return;
    state.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (e) {}
    if (window.I18N && typeof window.I18N.setLang === "function") {
      try { window.I18N.setLang(lang); } catch (e) {}
    }
    renderAll();
  }

  function applyStaticTranslations() {
    const L = t();
    if ($("headerTitleText")) $("headerTitleText").textContent = L.headerTitle;
    if ($("headerSubText")) $("headerSubText").textContent = L.headerSub;
    if ($("hudScoreLabel")) $("hudScoreLabel").textContent = L.scoreLabel;
    if ($("btnNavBack")) $("btnNavBack").textContent = L.btnBack;
    if ($("btnDsHubLink")) $("btnDsHubLink").textContent = L.btnHub;
    if ($("dictBtnText")) $("dictBtnText").textContent = L.dict;
    if ($("btnOpenMap")) $("btnOpenMap").textContent = L.btnMap;
    if ($("btnResetProgress")) $("btnResetProgress").textContent = L.btnReset;
    if ($("schemaPanelTitle")) $("schemaPanelTitle").textContent = L.schemaTitle;
    if ($("resultTabBtn")) $("resultTabBtn").textContent = L.resultTab;
    if ($("btnPrevQ")) $("btnPrevQ").textContent = L.prevBtn;
    if ($("btnNextQ")) $("btnNextQ").textContent = L.nextBtn;
    if ($("terminalShortcutText")) $("terminalShortcutText").textContent = L.shortcutText;
    if ($("sqlInput")) $("sqlInput").placeholder = L.sqlPlaceholder;
    if ($("btnRunSql")) $("btnRunSql").textContent = L.btnRun;
    if ($("btnPreviewExpected")) $("btnPreviewExpected").textContent = L.btnPreview;
    if ($("btnClearSql")) $("btnClearSql").textContent = L.btnClear;
    if ($("answerPanelTitle")) $("answerPanelTitle").textContent = L.ansTitle;
    if ($("btnCopyAnswerToEditor")) $("btnCopyAnswerToEditor").textContent = L.btnCopyAns;
    if ($("btnCloseMapModal")) $("btnCloseMapModal").textContent = L.btnCloseMap;
    if ($("mapModalSub")) $("mapModalSub").textContent = L.mapSub;

    if ($("btnLangUz")) $("btnLangUz").classList.toggle("active", state.lang === "uz");
    if ($("btnLangRu")) $("btnLangRu").classList.toggle("active", state.lang === "ru");
    if ($("btnLangEn")) $("btnLangEn").classList.toggle("active", state.lang === "en");

    if (typeof document !== "undefined" && document.documentElement) {
      document.documentElement.lang = state.lang;
    }
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.solvedIds)) state.solvedIds = new Set(parsed.solvedIds);
        if (typeof parsed.activeQuestionId === "number") state.activeQuestionId = parsed.activeQuestionId;
        if (typeof parsed.capital === "number") state.capital = parsed.capital;
        if (parsed.draftSqlByQ && typeof parsed.draftSqlByQ === "object") state.draftSqlByQ = parsed.draftSqlByQ;
      }
    } catch (e) {}

    try {
      const rawMock = localStorage.getItem(MOCK_EXAM_KEY);
      if (rawMock) {
        const parsed = JSON.parse(rawMock);
        if (Array.isArray(parsed.solvedIds)) state.mockSolvedIds = new Set(parsed.solvedIds);
        if (typeof parsed.activeMockQuestionId === "number") state.activeMockQuestionId = parsed.activeMockQuestionId;
        if (parsed.draftSqlByQ && typeof parsed.draftSqlByQ === "object") state.mockDraftSqlByQ = parsed.draftSqlByQ;
      }
    } catch (e) {}

    state.mockScoreMarks = OFFICIAL_MOCK_QUESTIONS
      .filter(mq => state.mockSolvedIds.has(mq.id))
      .reduce((acc, mq) => acc + (mq.marks || 10), 0);

    const cur = PREP_QUESTIONS.find(q => q.id === state.activeQuestionId);
    if (cur) state.activeSectorId = cur.sector;

    try {
      localStorage.setItem(DS_MOCK_PROGRESS_KEY, String(state.solvedIds.size));
    } catch (e) {}
  }

  function saveProgress() {
    try {
      const payload = {
        solvedIds: Array.from(state.solvedIds),
        activeQuestionId: state.activeQuestionId,
        capital: state.capital,
        draftSqlByQ: state.draftSqlByQ
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      localStorage.setItem(DS_MOCK_PROGRESS_KEY, String(state.solvedIds.size));
      syncCloudStorage(state.solvedIds.size);
    } catch (e) {}

    try {
      const mockPayload = {
        solvedIds: Array.from(state.mockSolvedIds),
        activeMockQuestionId: state.activeMockQuestionId,
        draftSqlByQ: state.mockDraftSqlByQ
      };
      localStorage.setItem(MOCK_EXAM_KEY, JSON.stringify(mockPayload));
    } catch (e) {}
  }

  function resetAllProgress() {
    const L = t();
    if (state.mode === "mock") {
      if (!window.confirm(L.confirmResetMock)) return;
      state.mockSolvedIds.clear();
      state.mockDraftSqlByQ = {};
      state.mockScoreMarks = 0;
      state.activeMockQuestionId = 1;
      saveProgress();
    } else {
      if (!window.confirm(L.confirmResetPrep)) return;
      state.solvedIds.clear();
      state.draftSqlByQ = {};
      state.capital = 0;
      state.activeSectorId = 1;
      state.activeQuestionId = 1;
      localStorage.removeItem(STORAGE_KEY);
      localStorage.setItem(DS_MOCK_PROGRESS_KEY, "0");
      syncCloudStorage(0);
      if (CFG.enableTimer) {
        stopTimerLoop();
        state.timersBySector = {};
        try { localStorage.removeItem(TIMER_STORAGE_KEY); } catch (e) {}
      }
    }

    if (window.SQL_GRADER && typeof window.SQL_GRADER.resetPlannerState === "function") {
      window.SQL_GRADER.resetPlannerState();
    }
    state.lastResultSet = null;
    state.activeTableTab = "aircraft";
    state.answerOpen = false;
    state.explainOpen = false;
    renderAll();
  }

  function renderHUD() {
    const L = t();
    const hudSolvedLabel = $("hudSolvedLabel");
    const hudSolved = $("hudSolved");
    const hudProgressFill = $("hudProgressFill");
    const hudScorePill = $("hudScorePill");
    const hudScoreVal = $("hudScoreVal");

    if (state.mode === "mock") {
      const mCount = state.mockSolvedIds.size;
      const mTotal = OFFICIAL_MOCK_QUESTIONS.length || 10;
      if (hudSolvedLabel) hudSolvedLabel.textContent = L.solvedLabelMock;
      if (hudSolved) hudSolved.textContent = `${mCount} / ${mTotal}`;
      if (hudProgressFill) hudProgressFill.style.width = `${Math.round((mCount / mTotal) * 100)}%`;
      if (hudScorePill) hudScorePill.style.display = "flex";
      if (hudScoreVal) hudScoreVal.textContent = `${state.mockScoreMarks} / 100 Marks`;
    } else {
      const total = PREP_QUESTIONS.length || 500;
      const solvedCount = state.solvedIds.size;
      if (hudSolvedLabel) hudSolvedLabel.textContent = L.solvedLabelPrep;
      if (hudSolved) hudSolved.textContent = `${solvedCount} / ${total}`;
      if (hudProgressFill) hudProgressFill.style.width = `${Math.round((solvedCount / total) * 100)}%`;
      if (CFG.showSectorMarks) {
        const secQs = PREP_QUESTIONS.filter(q => q.sector === state.activeSectorId);
        const secTotalMarks = secQs.reduce((acc, item) => acc + (item.marks || 10), 0);
        const secEarnedMarks = secQs.filter(item => state.solvedIds.has(item.id)).reduce((acc, item) => acc + (item.marks || 10), 0);
        if (hudScorePill) hudScorePill.style.display = "flex";
        if (hudScoreVal) hudScoreVal.textContent = `Mock ${state.activeSectorId}: ${secEarnedMarks} / ${secTotalMarks} Marks`;
      } else {
        if (hudScorePill) hudScorePill.style.display = "none";
      }
    }
    renderTimer();

    const btnMock = $("btnToggleMockExam");
    if (btnMock) {
      if (CFG.hideMockToggle || OFFICIAL_MOCK_QUESTIONS.length === 0) {
        btnMock.style.display = "none";
      } else if (state.mode === "mock") {
        btnMock.style.display = "";
        btnMock.classList.add("active");
        btnMock.textContent = L.btnMockBack;
      } else {
        btnMock.style.display = "";
        btnMock.classList.remove("active");
        btnMock.textContent = L.btnMockGo(state.mockSolvedIds.size, OFFICIAL_MOCK_QUESTIONS.length || 10);
      }
    }
  }

  function renderSectorBar() {
    const nav = $("sectorNavList");
    if (!nav) return;
    nav.innerHTML = "";

    if (state.mode === "mock") {
      OFFICIAL_MOCK_QUESTIONS.forEach(mq => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sector-tab";
        if (mq.id === state.activeMockQuestionId) btn.classList.add("active");
        if (state.mockSolvedIds.has(mq.id)) btn.classList.add("completed");
        btn.innerHTML = `<span>Mock Q${mq.id}</span><span class="sector-badge">${mq.marks} marks</span>`;
        btn.onclick = () => selectMockQuestion(mq.id);
        nav.appendChild(btn);
      });
      return;
    }

    SECTORS.forEach(sec => {
      const secQs = PREP_QUESTIONS.filter(q => q.sector === sec.id);
      const secSolved = secQs.filter(q => state.solvedIds.has(q.id)).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sector-tab";
      if (sec.id === state.activeSectorId) btn.classList.add("active");
      if (secQs.length > 0 && secSolved === secQs.length) btn.classList.add("completed");
      const tabLabel = getLocalizedField(sec, "tabLabel") || `S${sec.id} • Mock Q${sec.id}`;
      btn.innerHTML = `<span>${escapeHtml(tabLabel)}</span><span class="sector-badge">${secSolved}/${secQs.length}</span>`;
      btn.onclick = () => selectSector(sec.id);
      nav.appendChild(btn);
    });
  }

  function renderQuestionStrip() {
    const strip = $("floorQuestionStrip");
    if (!strip) return;
    strip.innerHTML = "";

    if (state.mode === "mock") {
      OFFICIAL_MOCK_QUESTIONS.forEach(mq => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "q-dot";
        if (mq.id === state.activeMockQuestionId) dot.classList.add("active");
        if (state.mockSolvedIds.has(mq.id)) dot.classList.add("solved");
        dot.textContent = `Q${mq.id}`;
        dot.title = `Mock Q${mq.id}: ${getLocalizedField(mq, "title")}`;
        dot.onclick = () => selectMockQuestion(mq.id);
        strip.appendChild(dot);
      });
      return;
    }

    const secQs = PREP_QUESTIONS.filter(q => q.sector === state.activeSectorId);
    secQs.forEach((q, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "q-dot";
      if (q.id === state.activeQuestionId) dot.classList.add("active");
      if (state.solvedIds.has(q.id)) dot.classList.add("solved");
      dot.textContent = CFG.stripPrefixQ ? `Q${idx + 1}` : String(idx + 1);
      dot.title = `#${q.id}: ${getLocalizedField(q, "title")}`;
      dot.onclick = () => selectQuestion(q.id);
      strip.appendChild(dot);
    });
  }

  function renderAnswerAndExplanationPanels() {
    const L = t();
    const q = getCurrentQuestion();
    const answerPanel = $("answerPanel");
    const answerSqlText = $("answerSqlText");
    const explainPanel = $("explainPanel");
    const btnShowAnswer = $("btnShowAnswer");
    const btnShowExplanation = $("btnShowExplanation");

    if (!q) return;

    if (answerPanel && answerSqlText) {
      answerPanel.classList.toggle("open", state.answerOpen);
      answerSqlText.textContent = formatSqlReadable(q.expectedSql);
    }
    if (btnShowAnswer) {
      btnShowAnswer.classList.toggle("open", state.answerOpen);
      btnShowAnswer.textContent = state.answerOpen ? L.btnHideAns : L.btnShowAns;
    }

    if (explainPanel) {
      explainPanel.classList.toggle("open", state.explainOpen);
      if (state.explainOpen) {
        explainPanel.innerHTML = window.SKYLINK_SQL_EXPLAINER
          ? window.SKYLINK_SQL_EXPLAINER.renderExplanationHTML(q, state.lang)
          : `<pre>${escapeHtml(q.explanation || q.hint || "")}</pre>`;
      } else {
        explainPanel.innerHTML = "";
      }
    }
    if (btnShowExplanation) {
      btnShowExplanation.classList.toggle("open", state.explainOpen);
      btnShowExplanation.textContent = state.explainOpen ? L.btnHideExp : L.btnShowExp;
    }
  }

  function renderActiveQuestion() {
    const L = t();
    const q = getCurrentQuestion();
    if (!q) return;

    const subTitle = $("sectorSubTitle");
    const mockRefText = $("mockRefText");
    const mockProgressText = $("mockProgressText");
    const qNumberBadge = $("qNumberBadge");
    const qDifficultyBadge = $("qDifficultyBadge");
    const qSourceBadge = $("qSourceBadge");
    const qTitle = $("qTitle");
    const qTask = $("qTask");
    const sqlInput = $("sqlInput");

    if (state.mode === "mock") {
      const tableList = Array.isArray(q.tables)
        ? q.tables
        : String(q.tables || "").split(",").map(s => s.trim()).filter(Boolean);
      if (subTitle) subTitle.textContent = L.mockSubTitle;
      if (mockRefText) mockRefText.textContent = L.mockBannerRef(q.id, q.marks, tableList.join(", "));
      if (mockProgressText) mockProgressText.textContent = L.mockTotalMarks(state.mockScoreMarks);
      if (qNumberBadge) qNumberBadge.textContent = L.mockQNum(q.id);
      if (qDifficultyBadge) {
        qDifficultyBadge.textContent = `${q.marks} Marks`;
        qDifficultyBadge.style.color = "#d2b47c";
      }
      if (qSourceBadge) qSourceBadge.textContent = "5BUIS009C SkyLink Lab Test";
      if (qTitle) qTitle.textContent = getLocalizedField(q, "title");
      if (qTask) {
        qTask.innerHTML = `<strong>${L.taskPrefix}</strong> ${formatInlineBackticks(getLocalizedTask(q)).replace(/\n/g, "<br>")}<br><span style="color:#7d8590;font-size:12px;">${L.mockTablesPrefix} <code>${escapeHtml(tableList.join(", "))}</code></span>`;
      }
      if (sqlInput) {
        sqlInput.value = state.mockDraftSqlByQ[q.id] !== undefined ? state.mockDraftSqlByQ[q.id] : "";
      }
    } else {
      const sec = SECTORS.find(s => s.id === q.sector) || { name: `Sektor ${q.sector}`, mockRef: `Mock Q${q.sector}`, subtitle: "" };
      const secName = getLocalizedField(sec, "name");
      const secSub = getLocalizedField(sec, "subtitle");
      const secRef = getLocalizedField(sec, "mockRef");
      const secQs = PREP_QUESTIONS.filter(item => item.sector === q.sector);
      const secSolved = secQs.filter(item => state.solvedIds.has(item.id)).length;
      const diffColors = { Easy: "#3fb950", Medium: "#d2b47c", Hard: "#f85149" };

      if (subTitle) subTitle.textContent = L.prepSubTitle(secName, secQs.length);
      if (mockRefText) mockRefText.textContent = `${secRef || ("Mock Q" + q.sector)} — ${secSub || secName}`;
      if (mockProgressText) {
        if (CFG.showSectorMarks) {
          const secTotalMarks = secQs.reduce((acc, item) => acc + (item.marks || 10), 0);
          const secEarnedMarks = secQs.filter(item => state.solvedIds.has(item.id)).reduce((acc, item) => acc + (item.marks || 10), 0);
          mockProgressText.textContent = `Mock ${q.sector}: ${secEarnedMarks}/${secTotalMarks} Marks (${secSolved}/${secQs.length})`;
        } else {
          mockProgressText.textContent = L.prepBannerSector(secSolved, secQs.length);
        }
      }
      if (qNumberBadge) qNumberBadge.textContent = L.prepQNum(q.id, PREP_QUESTIONS.length);
      if (qDifficultyBadge) {
        qDifficultyBadge.textContent = q.marks ? `${q.marks} Marks` : (getLocalizedField(q, "difficulty") || `Sector ${q.sector}`);
        qDifficultyBadge.style.color = q.marks ? "#d2b47c" : (diffColors[q.difficulty] || "#d2b47c");
      }
      if (qSourceBadge) qSourceBadge.textContent = q.source || `Mock Q${q.sector} Prep`;
      if (qTitle) qTitle.textContent = getLocalizedField(q, "title");
      if (qTask) {
        const cleanTask = String(getLocalizedTask(q)).replace(/\*\*/g, "");
        qTask.innerHTML = formatInlineBackticks(cleanTask).replace(/\n/g, "<br>");
      }
      if (sqlInput) {
        sqlInput.value = state.draftSqlByQ[q.id] !== undefined ? state.draftSqlByQ[q.id] : "";
      }
    }

    const feedbackBox = $("feedbackBox");
    if (feedbackBox) {
      feedbackBox.className = "feedback-box";
      feedbackBox.style.display = "none";
      feedbackBox.innerHTML = "";
    }

    renderAnswerAndExplanationPanels();
  }

  function renderSchemaTable(tableKey) {
    const L = t();
    state.activeTableTab = tableKey;
    document.querySelectorAll(".schema-tab").forEach(tab => {
      tab.classList.toggle("active", tab.dataset.table === tableKey);
    });

    const metaBar = $("tableMetaBar");
    const container = $("schemaTableDisplay");
    if (!container) return;

    if (tableKey === "result") {
      if (metaBar) {
        metaBar.innerHTML = state.lastResultSet && state.lastResultSet.success
          ? `<span>${L.resultMetaOk((state.lastResultSet.rows || []).length)}</span>`
          : `<span>${L.resultMetaWait}</span>`;
      }
      if (!state.lastResultSet) {
        container.innerHTML = `<div style="padding:20px; color:#7d8590; font-size:13px;">${L.noResultYet}</div>`;
        return;
      }
      renderResultTable(container, state.lastResultSet);
      return;
    }

    const rows = ALL_TABLES[tableKey];
    if (!Array.isArray(rows) || rows.length === 0) {
      if (metaBar) metaBar.innerHTML = "";
      container.innerHTML = `<div style="padding:18px; color:#7d8590;">Empty (${escapeHtml(tableKey)}).</div>`;
      return;
    }

    const cols = Object.keys(rows[0]);
    const keyMeta = TABLE_KEYS_META[tableKey] || { pk: [], fk: [] };
    const rolesMap = window.SKYLINK_SQL_EXPLAINER && window.SKYLINK_SQL_EXPLAINER.TABLE_ROLES_I18N
      ? (window.SKYLINK_SQL_EXPLAINER.TABLE_ROLES_I18N[state.lang] || window.SKYLINK_SQL_EXPLAINER.TABLE_ROLES_I18N.uz)
      : {};
    const roleDesc = rolesMap[tableKey] || "";

    if (metaBar) {
      const colPills = cols.map(c => {
        if (keyMeta.pk.includes(c)) return `<span class="col-pill pk">PK: ${escapeHtml(c)}</span>`;
        if (keyMeta.fk.includes(c)) return `<span class="col-pill fk">FK: ${escapeHtml(c)}</span>`;
        return `<span class="col-pill">${escapeHtml(c)}</span>`;
      }).join("");
      metaBar.innerHTML = `
        <div><strong>${escapeHtml(tableKey)}</strong> (${rows.length} ${L.rowsWord})${roleDesc ? ` — <span style="color:#8b949e;">${escapeHtml(roleDesc)}</span>` : ""}</div>
        <div class="col-pills">${colPills}</div>
      `;
    }

    const MAX_PREVIEW = 100;
    const previewRows = rows.slice(0, MAX_PREVIEW);

    let html = "";
    if (rows.length > MAX_PREVIEW) {
      html += `<div style="padding:6px 10px; font-size:11px; color:#d2b47c; background:#161b22; border-bottom:1px solid #30363d;">${L.previewCut(MAX_PREVIEW, rows.length)}</div>`;
    }
    html += `<table class="data-table"><thead><tr>${cols.map(c => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead><tbody>`;
    previewRows.forEach(r => {
      html += `<tr>${cols.map(c => {
        const val = r[c];
        return val === null || val === undefined
          ? `<td style="color:#6e7681; font-style:italic;">NULL</td>`
          : `<td>${escapeHtml(val)}</td>`;
      }).join("")}</tr>`;
    });
    html += `</tbody></table>`;
    container.innerHTML = html;
  }

  function renderResultTable(container, res) {
    const L = t();
    if (!res.success) {
      container.innerHTML = `<div style="padding:16px; color:#ffa198; font-family:var(--font-mono); font-size:12.5px;">✖ ${escapeHtml(res.error)}</div>`;
      return;
    }

    const rows = res.rows || [];
    const cols = res.columns || (rows[0] ? Object.keys(rows[0]) : []);
    if (rows.length === 0) {
      container.innerHTML = `<div style="padding:18px; color:#d2b47c; font-size:13px;">${L.zeroRows}</div>`;
      return;
    }

    const banner = res.isExplain
      ? `<div style="padding:6px 10px; font-size:11px; color:#79c0ff; background:rgba(88,166,255,0.08); border-bottom:1px solid #30363d;">PostgreSQL EXPLAIN (ANALYZE, BUFFERS) Query Plan</div>`
      : res.isDdl
        ? `<div style="padding:6px 10px; font-size:11px; color:#7ee787; background:rgba(46,160,67,0.1); border-bottom:1px solid #30363d;">${L.ddlBanner(rows.length)}</div>`
        : `<div style="padding:6px 10px; font-size:11px; color:#d2b47c; background:#161b22; border-bottom:1px solid #30363d;">${L.rowsBanner(rows.length)}</div>`;

    let html = banner + `<table class="data-table"><thead><tr>${cols.map(c => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead><tbody>`;
    rows.slice(0, 200).forEach(r => {
      html += `<tr>${cols.map(c => {
        const val = r[c];
        if (val === null || val === undefined) return `<td style="color:#6e7681;font-style:italic;">NULL</td>`;
        return `<td style="${res.isExplain ? "font-family:var(--font-mono);white-space:pre;" : ""}">${escapeHtml(val)}</td>`;
      }).join("")}</tr>`;
    });
    html += `</tbody></table>`;
    container.innerHTML = html;
  }

  function showFeedback(isSuccess, htmlMsg) {
    const box = $("feedbackBox");
    if (!box) return;
    box.className = `feedback-box ${isSuccess ? "success" : "error"}`;
    box.style.display = "block";
    box.innerHTML = htmlMsg;
  }

  function runUserQuery() {
    const L = t();
    const q = getCurrentQuestion();
    const sqlInput = $("sqlInput");
    if (!q || !sqlInput || !window.SQL_GRADER) return;

    if (CFG.enableTimer) {
      const tObj = getSectorTimer(state.activeSectorId);
      if (!tObj.running && !tObj.touched) ensureTimerRunning();
    }

    const rawSql = sqlInput.value.trim();
    if (!rawSql) {
      showFeedback(false, L.emptySql);
      return;
    }

    if (state.mode === "mock") {
      state.mockDraftSqlByQ[q.id] = sqlInput.value;
    } else {
      state.draftSqlByQ[q.id] = sqlInput.value;
    }

    const isPlannerOrDdl = /^\s*(EXPLAIN|CREATE\s+(?:UNIQUE\s+)?INDEX|DROP\s+INDEX|ANALYZE)\b/i.test(rawSql);
    if (!isPlannerOrDdl && window.DatabaseSQLDiagnostics) {
      const diagQuestion = { ...q, sector: q.sector || q.id };
      const diag = window.DatabaseSQLDiagnostics.diagnose(rawSql, diagQuestion, "dml");
      if (diag && !diag.passed) {
        const errMsg = (diag.errors && diag.errors[0] && (diag.errors[0].title || diag.errors[0].detail)) || "SQL syntax error.";
        state.lastResultSet = { success: false, error: errMsg };
        renderSchemaTable("result");
        showFeedback(false, diag.formattedHTML || `<pre style="white-space:pre-wrap;font-size:12px;">${escapeHtml(diag.formattedReport || errMsg)}</pre>`);
        return;
      }
    }

    if (typeof window.SQL_GRADER.resetPlannerState === "function") {
      window.SQL_GRADER.resetPlannerState();
    }
    const expRes = window.SQL_GRADER.execute(q.expectedSql);

    if (typeof window.SQL_GRADER.resetPlannerState === "function") {
      window.SQL_GRADER.resetPlannerState();
    }
    const userRes = window.SQL_GRADER.execute(rawSql);
    state.lastResultSet = userRes;
    renderSchemaTable("result");

    if (!userRes.success) {
      showFeedback(false, `${L.sqlErrPrefix} ${escapeHtml(userRes.error)}`);
      return;
    }

    const cmp = window.SQL_GRADER.compareResults(userRes, expRes, q);
    if (cmp.match) {
      if (state.mode === "mock") {
        const isFirst = !state.mockSolvedIds.has(q.id);
        state.mockSolvedIds.add(q.id);
        state.mockScoreMarks = OFFICIAL_MOCK_QUESTIONS
          .filter(mq => state.mockSolvedIds.has(mq.id))
          .reduce((acc, mq) => acc + (mq.marks || 10), 0);
        saveProgress();
        renderHUD();
        renderSectorBar();
        renderQuestionStrip();
        showFeedback(true, L.mockSuccess(q.id, q.marks, isFirst, state.mockScoreMarks, (userRes.rows || []).length));
      } else {
        const isFirst = !state.solvedIds.has(q.id);
        if (isFirst) {
          state.solvedIds.add(q.id);
          const pts = q.difficulty === "Hard" ? 30 : q.difficulty === "Medium" ? 20 : 10;
          state.capital += pts;
        }
        saveProgress();
        renderHUD();
        renderSectorBar();
        renderQuestionStrip();
        showFeedback(true, L.prepSuccess(q.id, state.solvedIds.size, PREP_QUESTIONS.length));
      }
    } else {
      showFeedback(false, `${L.mismatchPrefix}<br>${cmp.message}`);
    }
  }

  function previewExpected() {
    const L = t();
    const q = getCurrentQuestion();
    if (!q || !window.SQL_GRADER) return;
    if (typeof window.SQL_GRADER.resetPlannerState === "function") {
      window.SQL_GRADER.resetPlannerState();
    }
    const expRes = window.SQL_GRADER.execute(q.expectedSql);
    state.lastResultSet = expRes;
    renderSchemaTable("result");
    showFeedback(true, L.expectedShown((expRes.rows || []).length));
  }

  function clearEditor() {
    const q = getCurrentQuestion();
    const sqlInput = $("sqlInput");
    if (!sqlInput) return;
    sqlInput.value = "";
    if (q) {
      if (state.mode === "mock") state.mockDraftSqlByQ[q.id] = "";
      else state.draftSqlByQ[q.id] = "";
      saveProgress();
    }
    const feedbackBox = $("feedbackBox");
    if (feedbackBox) {
      feedbackBox.className = "feedback-box";
      feedbackBox.style.display = "none";
      feedbackBox.innerHTML = "";
    }
    sqlInput.focus();
  }

  function toggleAnswerPanel() {
    state.answerOpen = !state.answerOpen;
    renderAnswerAndExplanationPanels();
  }

  function toggleExplanationPanel() {
    state.explainOpen = !state.explainOpen;
    renderAnswerAndExplanationPanels();
  }

  function copyAnswerToEditor() {
    const L = t();
    const q = getCurrentQuestion();
    const sqlInput = $("sqlInput");
    if (!q || !sqlInput) return;
    sqlInput.value = formatSqlReadable(q.expectedSql);
    if (state.mode === "mock") {
      state.mockDraftSqlByQ[q.id] = sqlInput.value;
    } else {
      state.draftSqlByQ[q.id] = sqlInput.value;
    }
    saveProgress();
    sqlInput.focus();
    showFeedback(true, L.copiedMsg);
  }

  function selectSector(secId) {
    if (state.mode === "mock") state.mode = "prep";
    if (CFG.enableTimer) {
      const prevTimer = getSectorTimer(state.activeSectorId);
      if (prevTimer.running) {
        prevTimer.running = false;
        stopTimerLoop();
        saveTimers();
      }
    }
    state.activeSectorId = secId;
    const secQs = PREP_QUESTIONS.filter(q => q.sector === secId);
    if (secQs.length > 0) {
      const nextUnsolved = secQs.find(q => !state.solvedIds.has(q.id));
      state.activeQuestionId = nextUnsolved ? nextUnsolved.id : secQs[0].id;
    }
    state.answerOpen = false;
    state.explainOpen = false;
    saveProgress();
    renderAll();
  }

  function selectQuestion(qId) {
    state.mode = "prep";
    const found = PREP_QUESTIONS.find(q => q.id === qId);
    if (!found) return;
    if (CFG.enableTimer && found.sector !== state.activeSectorId) {
      const prevTimer = getSectorTimer(state.activeSectorId);
      if (prevTimer.running) {
        prevTimer.running = false;
        stopTimerLoop();
        saveTimers();
      }
    }
    state.activeQuestionId = qId;
    state.activeSectorId = found.sector;
    state.answerOpen = false;
    state.explainOpen = false;
    saveProgress();
    renderAll();
  }

  function selectMockQuestion(mockId) {
    state.mode = "mock";
    const found = OFFICIAL_MOCK_QUESTIONS.find(q => q.id === mockId);
    if (!found) return;
    state.activeMockQuestionId = mockId;
    state.answerOpen = false;
    state.explainOpen = false;
    saveProgress();
    renderAll();
  }

  function toggleMockMode() {
    state.mode = state.mode === "prep" ? "mock" : "prep";
    state.answerOpen = false;
    state.explainOpen = false;
    renderAll();
  }

  function navigatePrevNext(delta) {
    if (state.mode === "mock") {
      const nextId = Math.max(1, Math.min(OFFICIAL_MOCK_QUESTIONS.length, state.activeMockQuestionId + delta));
      selectMockQuestion(nextId);
    } else {
      const nextId = Math.max(1, Math.min(PREP_QUESTIONS.length, state.activeQuestionId + delta));
      selectQuestion(nextId);
    }
  }

  function openMapModal() {
    const L = t();
    const modal = $("mapModal");
    const grid = $("fullQuestionMapGrid");
    const title = $("mapModalTitle");
    if (!modal || !grid) return;

    grid.innerHTML = "";
    if (state.mode === "mock") {
      if (title) title.textContent = L.mapTitleMock;
      OFFICIAL_MOCK_QUESTIONS.forEach(mq => {
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "map-cell";
        if (state.mockSolvedIds.has(mq.id)) cell.classList.add("solved");
        if (mq.id === state.activeMockQuestionId) cell.classList.add("current");
        cell.textContent = `Q${mq.id}`;
        cell.title = `Mock Q${mq.id}: ${getLocalizedField(mq, "title")}`;
        cell.onclick = () => {
          modal.classList.remove("open");
          selectMockQuestion(mq.id);
        };
        grid.appendChild(cell);
      });
    } else {
      if (title) title.textContent = L.mapTitlePrep(PREP_QUESTIONS.length);
      SECTORS.forEach(sec => {
        const hdr = document.createElement("div");
        hdr.className = "map-sector-header";
        const secQs = PREP_QUESTIONS.filter(q => q.sector === sec.id);
        const solvedInSec = secQs.filter(q => state.solvedIds.has(q.id)).length;
        hdr.textContent = `${getLocalizedField(sec, "name")} — ${solvedInSec}/${secQs.length}`;
        grid.appendChild(hdr);

        secQs.forEach(q => {
          const cell = document.createElement("button");
          cell.type = "button";
          cell.className = "map-cell";
          if (state.solvedIds.has(q.id)) cell.classList.add("solved");
          if (q.id === state.activeQuestionId) cell.classList.add("current");
          cell.textContent = String(q.id);
          cell.title = `#${q.id}: ${getLocalizedField(q, "title")}`;
          cell.onclick = () => {
            modal.classList.remove("open");
            selectQuestion(q.id);
          };
          grid.appendChild(cell);
        });
      });
    }

    modal.classList.add("open");
  }

  function renderAll() {
    applyStaticTranslations();
    renderHUD();
    renderSectorBar();
    renderQuestionStrip();
    renderActiveQuestion();
    renderSchemaTable(state.activeTableTab);
  }

  function initApp() {
    DB = window.COMPANY_DB || window.SKYLINK_DB || {};
    SECTORS = DB.sectors || [];
    OFFICIAL_MOCK_QUESTIONS = DB.officialMockQuestions || [];

    PREP_QUESTIONS = []
      .concat(window.QUESTIONS_S1 || [])
      .concat(window.QUESTIONS_S2 || [])
      .concat(window.QUESTIONS_S3 || [])
      .concat(window.QUESTIONS_S4 || [])
      .concat(window.QUESTIONS_S5 || [])
      .concat(window.QUESTIONS_S6 || [])
      .concat(window.QUESTIONS_S7 || [])
      .concat(window.QUESTIONS_S8 || [])
      .concat(window.QUESTIONS_S9 || [])
      .concat(window.QUESTIONS_S10 || []);

    ALL_TABLES = {
      aircraft: DB.aircraft || [],
      aircraft_type: DB.aircraft_type || [],
      employee: DB.employee || [],
      salary_band: DB.salary_band || [],
      job_applicant: DB.job_applicant || [],
      airport: DB.airport || [],
      country: DB.country || [],
      route: DB.route || [],
      flight: DB.flight || [],
      maintenance_event: DB.maintenance_event || [],
      crew_assignment: DB.crew_assignment || [],
      booking: DB.booking || [],
      ticket: DB.ticket || [],
      passenger: DB.passenger || []
    };

    if (window.I18N && typeof window.I18N.init === "function") {
      try { window.I18N.init(); } catch (e) {}
    }

    loadLanguage();
    loadProgress();
    loadTimers();

    if ($("btnTimerToggle")) $("btnTimerToggle").onclick = toggleSectorTimer;
    if ($("btnTimerReset")) $("btnTimerReset").onclick = resetSectorTimer;
    if ($("btnLangUz")) $("btnLangUz").onclick = () => setLanguage("uz");
    if ($("btnLangRu")) $("btnLangRu").onclick = () => setLanguage("ru");
    if ($("btnLangEn")) $("btnLangEn").onclick = () => setLanguage("en");

    if ($("btnRunSql")) $("btnRunSql").onclick = runUserQuery;
    if ($("btnPreviewExpected")) $("btnPreviewExpected").onclick = previewExpected;
    if ($("btnClearSql")) $("btnClearSql").onclick = clearEditor;
    if ($("btnShowAnswer")) $("btnShowAnswer").onclick = toggleAnswerPanel;
    if ($("btnShowExplanation")) $("btnShowExplanation").onclick = toggleExplanationPanel;
    if ($("btnCopyAnswerToEditor")) $("btnCopyAnswerToEditor").onclick = copyAnswerToEditor;
    if ($("btnPrevQ")) $("btnPrevQ").onclick = () => navigatePrevNext(-1);
    if ($("btnNextQ")) $("btnNextQ").onclick = () => navigatePrevNext(1);
    if ($("btnToggleMockExam")) $("btnToggleMockExam").onclick = toggleMockMode;
    if ($("btnOpenMap")) $("btnOpenMap").onclick = openMapModal;
    if ($("btnCloseMapModal")) $("btnCloseMapModal").onclick = () => $("mapModal").classList.remove("open");
    if ($("btnResetProgress")) $("btnResetProgress").onclick = resetAllProgress;

    document.querySelectorAll(".schema-tab").forEach(tab => {
      tab.addEventListener("click", () => renderSchemaTable(tab.dataset.table));
    });

    const sqlInput = $("sqlInput");
    if (sqlInput) {
      sqlInput.addEventListener("input", () => {
        const q = getCurrentQuestion();
        if (!q) return;
        if (state.mode === "mock") {
          state.mockDraftSqlByQ[q.id] = sqlInput.value;
        } else {
          state.draftSqlByQ[q.id] = sqlInput.value;
        }
      });
      sqlInput.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
          e.preventDefault();
          runUserQuery();
        }
      });
    }

    try {
      if (window.Telegram && window.Telegram.WebApp) {
        window.Telegram.WebApp.ready();
        window.Telegram.WebApp.expand();
      }
    } catch (e) {}

    renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }
})();
