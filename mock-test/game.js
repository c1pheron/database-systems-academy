/**
 * ============================================================================
 * DATABASE SYSTEMS ACADEMY — MOCK TEST PREP (W4–W8) • CONTROLLER (game.js)
 * ============================================================================
 * 10 Mock darajasi x 50 tayyorgarlik savoli = 500 savol + 10 Rasmiy Mock Imtihon.
 * To'liq SkyLink Airways PostgreSQL (14 jadval) dvigatelida ishlaydi.
 */
(function () {
  "use strict";

  const STORAGE_KEY = "wiut_ds_mock_test_v1";
  const MOCK_EXAM_KEY = "wiut_ds_mock_exam_10_v1";
  const DS_MOCK_PROGRESS_KEY = "DS_MOCK_PROGRESS";

  let DB = null;
  let SECTORS = [];
  let PREP_QUESTIONS = [];
  let OFFICIAL_MOCK_QUESTIONS = [];
  let ALL_TABLES = {};
  let arena = null;

  const state = {
    mode: "prep", // "prep" (500 savol) | "mock" (10 rasmiy savol)
    activeSectorId: 1,
    activeQuestionId: 1,
    activeMockQuestionId: 1,
    activeTableTab: "aircraft",
    lastResultSet: null,

    solvedIds: new Set(),
    resolvedEventIds: new Set(),
    capital: 0,
    draftSqlByQ: {},

    mockSolvedIds: new Set(),
    mockDraftSqlByQ: {},
    mockScoreMarks: 0,

    pendingEvent: null
  };

  function getActiveQuestions() {
    return state.mode === "mock" ? OFFICIAL_MOCK_QUESTIONS : PREP_QUESTIONS;
  }

  function getActiveSolvedSet() {
    return state.mode === "mock" ? state.mockSolvedIds : state.solvedIds;
  }

  function getCurrentQuestion() {
    if (state.mode === "mock") {
      return OFFICIAL_MOCK_QUESTIONS.find(q => q.id === state.activeMockQuestionId) || OFFICIAL_MOCK_QUESTIONS[0];
    }
    return PREP_QUESTIONS.find(q => q.id === state.activeQuestionId) || PREP_QUESTIONS[0];
  }

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function syncCloudStorage(solvedCount) {
    try {
      const tg = window.Telegram && window.Telegram.WebApp;
      if (tg && tg.CloudStorage) {
        tg.CloudStorage.setItem(DS_MOCK_PROGRESS_KEY, String(solvedCount), function () {});
      }
    } catch (e) { /* ignore outside Telegram */ }
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.solvedIds)) state.solvedIds = new Set(parsed.solvedIds);
        if (Array.isArray(parsed.resolvedEventIds)) state.resolvedEventIds = new Set(parsed.resolvedEventIds);
        if (typeof parsed.activeQuestionId === "number") state.activeQuestionId = parsed.activeQuestionId;
        if (typeof parsed.capital === "number") state.capital = parsed.capital;
        if (parsed.draftSqlByQ && typeof parsed.draftSqlByQ === "object") state.draftSqlByQ = parsed.draftSqlByQ;
      }
    } catch (e) { /* ignore corrupted storage */ }

    try {
      const rawMock = localStorage.getItem(MOCK_EXAM_KEY);
      if (rawMock) {
        const parsed = JSON.parse(rawMock);
        if (Array.isArray(parsed.solvedIds)) state.mockSolvedIds = new Set(parsed.solvedIds);
        if (typeof parsed.activeMockQuestionId === "number") state.activeMockQuestionId = parsed.activeMockQuestionId;
        if (parsed.draftSqlByQ && typeof parsed.draftSqlByQ === "object") state.mockDraftSqlByQ = parsed.draftSqlByQ;
      }
    } catch (e) { /* ignore */ }

    // Recalculate mock marks
    state.mockScoreMarks = 0;
    OFFICIAL_MOCK_QUESTIONS.forEach(mq => {
      if (state.mockSolvedIds.has(mq.id)) state.mockScoreMarks += (mq.marks || 10);
    });

    const cur = PREP_QUESTIONS.find(q => q.id === state.activeQuestionId);
    if (cur) state.activeSectorId = cur.sector;

    // Ensure hub counter stays in sync
    try {
      localStorage.setItem(DS_MOCK_PROGRESS_KEY, String(state.solvedIds.size));
    } catch (e) {}
  }

  function saveProgress() {
    try {
      const payload = {
        solvedIds: Array.from(state.solvedIds),
        resolvedEventIds: Array.from(state.resolvedEventIds),
        activeQuestionId: state.activeQuestionId,
        capital: state.capital,
        draftSqlByQ: state.draftSqlByQ
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      localStorage.setItem(DS_MOCK_PROGRESS_KEY, String(state.solvedIds.size));
      syncCloudStorage(state.solvedIds.size);
    } catch (e) { /* quota fallback */ }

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
    if (state.mode === "mock") {
      const ok = window.confirm("Rasmiy 10 ta Mock Imtihon natijalarini noldan boshlashni xohlaysizmi?");
      if (!ok) return;
      state.mockSolvedIds.clear();
      state.mockDraftSqlByQ = {};
      state.mockScoreMarks = 0;
      state.activeMockQuestionId = 1;
      saveProgress();
    } else {
      const ok = window.confirm("Mock Test (500 ta savol) bo'yicha barcha progress va ballarni noldan boshlashni xohlaysizmi?");
      if (!ok) return;
      state.solvedIds.clear();
      state.resolvedEventIds.clear();
      state.draftSqlByQ = {};
      state.capital = 0;
      state.activeSectorId = 1;
      state.activeQuestionId = 1;
      localStorage.removeItem(STORAGE_KEY);
      localStorage.setItem(DS_MOCK_PROGRESS_KEY, "0");
      syncCloudStorage(0);
    }

    if (window.SQL_GRADER && typeof window.SQL_GRADER.resetPlannerState === "function") {
      window.SQL_GRADER.resetPlannerState();
    }
    state.lastResultSet = null;
    state.activeTableTab = "aircraft";
    renderAll();
    updateTicker("🏛 Prof. Atlas", "Progress noldan boshlandi. SkyLink PostgreSQL bilan qayta mashq qilishga tayyormisiz!");
  }

  function renderHUD() {
    const solvedCount = state.solvedIds.size;
    const ranks = (DB && DB.careerRanks) || [];
    let currentRank = ranks[0] || { title: "🛫 SkyLink Trainee", badge: "🛫", salary: 0 };
    for (let i = ranks.length - 1; i >= 0; i--) {
      if (solvedCount >= ranks[i].minSolved) {
        currentRank = ranks[i];
        break;
      }
    }

    const hudRankTitle = $("hudRankTitle");
    if (hudRankTitle) hudRankTitle.textContent = currentRank.title;

    const hudCapital = $("hudCapital");
    if (hudCapital) {
      hudCapital.textContent = state.mode === "mock"
        ? `${state.mockScoreMarks} / 100 Marks`
        : `${state.capital.toLocaleString("en-US")} Ball`;
    }

    const hudSolvedLabel = $("hudSolvedLabel");
    const hudSolved = $("hudSolved");
    const hudProgressFill = $("hudProgressFill");

    if (state.mode === "mock") {
      const mCount = state.mockSolvedIds.size;
      const mTotal = OFFICIAL_MOCK_QUESTIONS.length || 10;
      if (hudSolvedLabel) hudSolvedLabel.textContent = "Rasmiy Mock:";
      if (hudSolved) hudSolved.textContent = `${mCount} / ${mTotal}`;
      if (hudProgressFill) hudProgressFill.style.width = `${Math.round((mCount / mTotal) * 100)}%`;
    } else {
      const total = PREP_QUESTIONS.length || 500;
      if (hudSolvedLabel) hudSolvedLabel.textContent = "Tayyorgarlik:";
      if (hudSolved) hudSolved.textContent = `${solvedCount} / ${total}`;
      if (hudProgressFill) hudProgressFill.style.width = `${Math.round((solvedCount / total) * 100)}%`;
    }

    const btnMock = $("btnToggleMockExam");
    if (btnMock) {
      if (state.mode === "mock") {
        btnMock.classList.add("active");
        btnMock.textContent = "📚 500 Prepga Qaytish";
      } else {
        btnMock.classList.remove("active");
        btnMock.textContent = `🎯 Rasmiy 10 Mock (${state.mockSolvedIds.size}/10)`;
      }
    }

    const unread = ((DB && DB.officeEvents) || []).filter(e => !state.resolvedEventIds.has(e.id));
    const badge = $("eventBadgeCount");
    if (badge) {
      badge.textContent = unread.length > 0 ? `${unread.length} Yangi` : "0";
    }
  }

  function renderSectorBar() {
    const nav = $("sectorNavList");
    if (!nav) return;
    nav.innerHTML = "";

    if (state.mode === "mock") {
      OFFICIAL_MOCK_QUESTIONS.forEach(mq => {
        const btn = document.createElement("button");
        btn.className = "sector-tab";
        if (mq.id === state.activeMockQuestionId) btn.classList.add("active");
        if (state.mockSolvedIds.has(mq.id)) btn.classList.add("completed");
        btn.innerHTML = `<span>🎯 Mock Q${mq.id}</span><span class="sector-badge">${mq.marks} marks</span>`;
        btn.onclick = () => selectMockQuestion(mq.id);
        nav.appendChild(btn);
      });
      return;
    }

    SECTORS.forEach(sec => {
      const secQs = PREP_QUESTIONS.filter(q => q.sector === sec.id);
      const secSolved = secQs.filter(q => state.solvedIds.has(q.id)).length;
      const btn = document.createElement("button");
      btn.className = "sector-tab";
      if (sec.id === state.activeSectorId) btn.classList.add("active");
      if (secQs.length > 0 && secSolved === secQs.length) btn.classList.add("completed");
      btn.innerHTML = `<span>${sec.icon || "✈️"} S${sec.id} (${sec.mockRef || "Q" + sec.id})</span><span class="sector-badge">${secSolved}/${secQs.length}</span>`;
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
        dot.className = "q-dot";
        if (mq.id === state.activeMockQuestionId) dot.classList.add("active");
        if (state.mockSolvedIds.has(mq.id)) dot.classList.add("solved");
        dot.textContent = `Q${mq.id}`;
        dot.title = `Mock Q${mq.id}: ${mq.title} (${mq.marks} ball)`;
        dot.onclick = () => selectMockQuestion(mq.id);
        strip.appendChild(dot);
      });
      return;
    }

    const secQs = PREP_QUESTIONS.filter(q => q.sector === state.activeSectorId);
    secQs.forEach((q, idx) => {
      const dot = document.createElement("button");
      dot.className = "q-dot";
      if (q.id === state.activeQuestionId) dot.classList.add("active");
      if (state.solvedIds.has(q.id)) dot.classList.add("solved");
      dot.textContent = String(idx + 1);
      dot.title = `#${q.id}: ${q.title}`;
      dot.onclick = () => selectQuestion(q.id);
      strip.appendChild(dot);
    });
  }

  function renderActiveQuestion() {
    const q = getCurrentQuestion();
    if (!q) return;

    const subTitle = $("sectorSubTitle");
    const mockRefText = $("mockRefText");
    const mockProgressText = $("mockProgressText");
    const qNumberBadge = $("qNumberBadge");
    const qDifficultyBadge = $("qDifficultyBadge");
    const qSourceBadge = $("qSourceBadge");
    const qTitle = $("qTitle");
    const qStory = $("qStory");
    const qTask = $("qTask");
    const qTagsList = $("qTagsList");
    const sqlInput = $("sqlInput");
    const floorHeaderTitle = $("floorHeaderTitle");

    if (state.mode === "mock") {
      const tableList = Array.isArray(q.tables)
        ? q.tables
        : String(q.tables || "").split(",").map(s => s.trim()).filter(Boolean);
      if (subTitle) subTitle.textContent = `Rasmiy WIUT SkyLink Mock Imtihoni (10 ta savol • 100 Marks)`;
      if (mockRefText) mockRefText.textContent = `🎯 Rasmiy Mock Imtihon — Q${q.id} (${q.marks} Marks) | Jadvallar: ${tableList.join(", ")}`;
      if (mockProgressText) mockProgressText.textContent = `Ball: ${state.mockScoreMarks} / 100`;
      if (qNumberBadge) qNumberBadge.textContent = `Rasmiy Mock Q${q.id} / 10`;
      if (qDifficultyBadge) qDifficultyBadge.textContent = `${q.marks} Marks`;
      if (qSourceBadge) qSourceBadge.textContent = "5BUIS009C SkyLink Lab Test";
      if (qTitle) qTitle.textContent = q.title;
      if (qStory) qStory.textContent = `SkyLink Airways PostgreSQL imtihon vazifasi. Foydalaniladigan jadvallar: ${tableList.join(", ")}.`;
      if (qTask) qTask.innerHTML = escapeHtml(q.taskUz || "").replace(/\n/g, "<br>");
      if (qTagsList) {
        qTagsList.innerHTML = tableList
          .map(t => `<span style="background:rgba(200,169,110,0.12);border:1px solid rgba(200,169,110,0.28);color:#dfc288;padding:2px 8px;border-radius:4px;font-size:10.5px;font-family:'JetBrains Mono',monospace;">${escapeHtml(t)}</span>`)
          .join("");
      }
      if (sqlInput) {
        sqlInput.value = state.mockDraftSqlByQ[q.id] !== undefined ? state.mockDraftSqlByQ[q.id] : "";
      }
      if (floorHeaderTitle) {
        floorHeaderTitle.textContent = `🎯 RASMIY MOCK IMTIHON — Q${q.id}: ${q.title} (${q.marks} Marks)`;
      }
      if (arena && typeof arena.setSector === "function") arena.setSector(q.id);
    } else {
      const sec = SECTORS.find(s => s.id === q.sector) || { name: `Sektor ${q.sector}`, mockRef: `Mock Q${q.sector}`, subtitle: "" };
      const secQs = PREP_QUESTIONS.filter(item => item.sector === q.sector);
      const secSolved = secQs.filter(item => state.solvedIds.has(item.id)).length;
      const diffColors = { Easy: "#8fb896", Medium: "#dfc288", Hard: "#f87171" };

      if (subTitle) subTitle.textContent = `${sec.name} (${secQs.length} ta mashq)`;
      if (mockRefText) mockRefText.textContent = `🏛 ${sec.mockRef || ("Mock Q" + q.sector)} — ${sec.subtitle || sec.name}`;
      if (mockProgressText) mockProgressText.textContent = `Sektor: ${secSolved} / ${secQs.length}`;
      if (qNumberBadge) qNumberBadge.textContent = `Savol #${q.id} / ${PREP_QUESTIONS.length}`;
      if (qDifficultyBadge) {
        qDifficultyBadge.textContent = `Sektor ${q.sector} • ${q.difficulty || "Medium"}`;
        qDifficultyBadge.style.color = diffColors[q.difficulty] || "#dfc288";
      }
      if (qSourceBadge) qSourceBadge.textContent = q.source || `Mock Q${q.sector} Prep`;
      if (qTitle) qTitle.textContent = q.title;
      if (qStory) qStory.textContent = q.story || "";
      if (qTask) qTask.innerHTML = escapeHtml(q.taskUz || q.task || "").replace(/\n/g, "<br>");
      if (qTagsList) {
        qTagsList.innerHTML = (q.tags || [])
          .map(t => `<span style="background:rgba(56,189,248,0.1);border:1px solid rgba(56,189,248,0.28);color:#bae6fd;padding:2px 8px;border-radius:4px;font-size:10.5px;font-family:'JetBrains Mono',monospace;">#${escapeHtml(t)}</span>`)
          .join("");
      }
      if (sqlInput) {
        sqlInput.value = state.draftSqlByQ[q.id] !== undefined ? state.draftSqlByQ[q.id] : "";
      }
      if (floorHeaderTitle) {
        floorHeaderTitle.textContent = `${sec.icon || "🛫"} ${sec.name} • ${sec.mockRef || ""}`;
      }
      if (arena && typeof arena.setSector === "function") arena.setSector(q.sector);
    }

    const hintBox = $("hintBox");
    if (hintBox) {
      hintBox.className = "hint-box";
      hintBox.style.display = "none";
      hintBox.innerHTML = "";
    }
    const feedbackBox = $("feedbackBox");
    if (feedbackBox) {
      feedbackBox.className = "feedback-box";
      feedbackBox.style.display = "none";
      feedbackBox.innerHTML = "";
    }
  }

  function renderSchemaTable(tableKey) {
    state.activeTableTab = tableKey;
    document.querySelectorAll(".schema-tab").forEach(tab => {
      tab.classList.toggle("active", tab.dataset.table === tableKey);
    });

    const container = $("schemaTableDisplay");
    if (!container) return;

    if (tableKey === "result") {
      if (!state.lastResultSet) {
        container.innerHTML = `<div style="padding:20px; color:#8d8174; font-size:13px;">Hali so'rov bajarilmadi. O'ng tomonda SQL yozib <b>Tekshirish</b> tugmasini bosing.</div>`;
        return;
      }
      renderResultTable(container, state.lastResultSet);
      return;
    }

    const rows = ALL_TABLES[tableKey];
    if (!Array.isArray(rows) || rows.length === 0) {
      container.innerHTML = `<div style="padding:18px; color:#8d8174;">Jadval bo'sh yoki topilmadi (${escapeHtml(tableKey)}).</div>`;
      return;
    }

    const cols = Object.keys(rows[0]);
    const MAX_PREVIEW = 100;
    const previewRows = rows.slice(0, MAX_PREVIEW);

    let html = "";
    if (rows.length > MAX_PREVIEW) {
      html += `<div style="padding:6px 10px; font-size:11px; color:#dfc288; background:#1c1714; border-bottom:1px solid #352c24;">📋 <b>${escapeHtml(tableKey)}</b> — dastlabki ${MAX_PREVIEW} ta qator ko'rsatilmoqda (jami: ${rows.length} ta qator SQL dvigatelida mavjud).</div>`;
    }
    html += `<table class="data-table"><thead><tr>${cols.map(c => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead><tbody>`;
    previewRows.forEach(r => {
      html += `<tr>${cols.map(c => {
        const val = r[c];
        return val === null || val === undefined
          ? `<td style="color:#6c6258; font-style:italic;">NULL</td>`
          : `<td>${escapeHtml(val)}</td>`;
      }).join("")}</tr>`;
    });
    html += `</tbody></table>`;
    container.innerHTML = html;
  }

  function renderResultTable(container, res) {
    if (!res.success) {
      container.innerHTML = `<div style="padding:16px; color:#fca5a5; font-family:'JetBrains Mono',monospace; font-size:12.5px;">✖ Xatolik: ${escapeHtml(res.error)}</div>`;
      return;
    }

    const rows = res.rows || [];
    const cols = res.columns || (rows[0] ? Object.keys(rows[0]) : []);
    if (rows.length === 0) {
      container.innerHTML = `<div style="padding:18px; color:#dfc288; font-size:13px;">So'rov muvaffaqiyatli bajarildi, lekin <b>0 ta qator</b> qaytarildi.</div>`;
      return;
    }

    const banner = res.isExplain
      ? `<div style="padding:6px 10px; font-size:11px; color:#bae6fd; background:rgba(56,189,248,0.1); border-bottom:1px solid rgba(56,189,248,0.25);">⚡ PostgreSQL EXPLAIN (ANALYZE, BUFFERS) Query Plan</div>`
      : res.isDdl
        ? `<div style="padding:6px 10px; font-size:11px; color:#a3d9ab; background:rgba(92,141,115,0.15); border-bottom:1px solid rgba(92,141,115,0.3);">🛠 DDL / Planner Catalog Yangilandi (${rows.length} qator)</div>`
        : `<div style="padding:6px 10px; font-size:11px; color:#c8a96e; background:#1c1714; border-bottom:1px solid #352c24;">📊 Natija: ${rows.length} ta qator</div>`;

    let html = banner + `<table class="data-table"><thead><tr>${cols.map(c => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead><tbody>`;
    rows.slice(0, 200).forEach(r => {
      html += `<tr>${cols.map(c => {
        const val = r[c];
        if (val === null || val === undefined) return `<td style="color:#6c6258;font-style:italic;">NULL</td>`;
        return `<td style="${res.isExplain ? "font-family:'JetBrains Mono',monospace;white-space:pre;" : ""}">${escapeHtml(val)}</td>`;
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
    const q = getCurrentQuestion();
    const sqlInput = $("sqlInput");
    if (!q || !sqlInput || !window.SQL_GRADER) return;

    const rawSql = sqlInput.value.trim();
    if (!rawSql) {
      showFeedback(false, "Iltimos, avval PostgreSQL so'rovini yozing!");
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
        const errMsg = (diag.errors && diag.errors[0] && (diag.errors[0].title || diag.errors[0].detail)) || "SQL sintaksis xatoligi.";
        state.lastResultSet = { success: false, error: errMsg };
        renderSchemaTable("result");
        showFeedback(false, diag.formattedHTML || `<pre style="white-space:pre-wrap;font-size:12px;">${escapeHtml(diag.formattedReport || errMsg)}</pre>`);
        return;
      }
    }

    // Fresh planner state for deterministic comparison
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
      showFeedback(false, `✖ <b>SQL Xatolik:</b> ${escapeHtml(userRes.error)}`);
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
        showFeedback(
          true,
          `🎉 <b>To'g'ri! Rasmiy Mock Q${q.id} (${q.marks} Marks) bajarildi!</b>${isFirst ? ` Jami Mock balingiz: <b>${state.mockScoreMarks} / 100</b>.` : ""}<br><span style="font-size:12px;color:#b8d8be;">Natija <b>📊 Natija</b> oynasida (${(userRes.rows || []).length} qator) ko'rsatildi.</span>`
        );
        updateTicker("🏛 Prof. Atlas", `Ajoyib! Rasmiy Mock Q${q.id} (${q.marks} marks) to'liq tasdiqlandi!`);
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
        showFeedback(
          true,
          `✓ <b>To'g'ri! Savol #${q.id} muvaffaqiyatli yechildi!</b> ${isFirst ? `(Jami yechilgan: <b>${state.solvedIds.size} / ${PREP_QUESTIONS.length}</b>)` : ""}<br><span style="font-size:12px;color:#b8d8be;">${escapeHtml(q.explanation || "")}</span>`
        );
        updateTicker("🏛 Prof. Atlas", `Barakalla! #${q.id} (${q.title}) muvaffaqiyatli tasdiqlandi!`);
        checkTriggerEvent();
      }
    } else {
      showFeedback(false, `⚠ <b>Natija mos kelmadi:</b><br>${cmp.message}`);
      updateTicker("🕵️ Tahlilchi", `#${q.id} natijasi kutilganidan farq qildi. Ustunlar, JOIN va WHERE shartlarini ko'ring.`);
    }
  }

  function previewExpected() {
    const q = getCurrentQuestion();
    if (!q || !window.SQL_GRADER) return;
    if (typeof window.SQL_GRADER.resetPlannerState === "function") {
      window.SQL_GRADER.resetPlannerState();
    }
    const expRes = window.SQL_GRADER.execute(q.expectedSql);
    state.lastResultSet = expRes;
    renderSchemaTable("result");
    showFeedback(true, `👁 <b>Kutilgan Natija Jadvali</b> chap tarafdagi <b>📊 Natija</b> oynasida ko'rsatildi (${(expRes.rows || []).length} ta qator).`);
  }

  function showHint() {
    const q = getCurrentQuestion();
    const hintBox = $("hintBox");
    if (!q || !hintBox) return;
    hintBox.style.display = "block";
    hintBox.innerHTML = `💡 <b>Professor Atlas Maslahati:</b> ${escapeHtml(q.hint || "Jadval bog'lanishlari va PostgreSQL sintaksisini tekshiring.")}`;
  }

  function revealAnswer() {
    const q = getCurrentQuestion();
    const sqlInput = $("sqlInput");
    if (!q || !sqlInput) return;
    sqlInput.value = q.expectedSql;
    if (state.mode === "mock") {
      state.mockDraftSqlByQ[q.id] = q.expectedSql;
    } else {
      state.draftSqlByQ[q.id] = q.expectedSql;
    }
    saveProgress();
    showFeedback(true, `🔑 <b>Namuna Yechim</b> muharrirga yuklandi. Endi <b>Tekshirish</b> tugmasini bosib jonli natijani ko'ring!`);
  }

  function selectSector(secId) {
    if (state.mode === "mock") {
      state.mode = "prep";
    }
    state.activeSectorId = secId;
    const secQs = PREP_QUESTIONS.filter(q => q.sector === secId);
    if (secQs.length > 0) {
      const nextUnsolved = secQs.find(q => !state.solvedIds.has(q.id));
      state.activeQuestionId = nextUnsolved ? nextUnsolved.id : secQs[0].id;
    }
    saveProgress();
    renderAll();
  }

  function selectQuestion(qId) {
    state.mode = "prep";
    const found = PREP_QUESTIONS.find(q => q.id === qId);
    if (!found) return;
    state.activeQuestionId = qId;
    state.activeSectorId = found.sector;
    saveProgress();
    renderAll();
  }

  function selectMockQuestion(mockId) {
    state.mode = "mock";
    const found = OFFICIAL_MOCK_QUESTIONS.find(q => q.id === mockId);
    if (!found) return;
    state.activeMockQuestionId = mockId;
    saveProgress();
    renderAll();
  }

  function toggleMockMode() {
    state.mode = state.mode === "prep" ? "mock" : "prep";
    renderAll();
    updateTicker(
      "🏛 Prof. Atlas",
      state.mode === "mock"
        ? "🎯 Rasmiy 10 ta WIUT SkyLink Mock Imtihon savollariga o'tildi (100 Marks)!"
        : "📚 500 ta tayyorgarlik savollari rejimiga qaytildi."
    );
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
    const modal = $("mapModal");
    const grid = $("fullQuestionMapGrid");
    const title = $("mapModalTitle");
    if (!modal || !grid) return;

    grid.innerHTML = "";
    if (state.mode === "mock") {
      if (title) title.textContent = "Rasmiy Mock Imtihon — 10 ta Savol Xaritasi";
      OFFICIAL_MOCK_QUESTIONS.forEach(mq => {
        const cell = document.createElement("button");
        cell.className = "map-cell";
        if (state.mockSolvedIds.has(mq.id)) cell.classList.add("solved");
        if (mq.id === state.activeMockQuestionId) cell.classList.add("current");
        cell.textContent = `Q${mq.id}`;
        cell.title = `Mock Q${mq.id}: ${mq.title}`;
        cell.onclick = () => {
          modal.classList.remove("open");
          selectMockQuestion(mq.id);
        };
        grid.appendChild(cell);
      });
    } else {
      if (title) title.textContent = `Mock Test Tayyorgarlik — Barcha ${PREP_QUESTIONS.length} Ta Savol Xaritasi`;
      SECTORS.forEach(sec => {
        const hdr = document.createElement("div");
        hdr.className = "map-sector-header";
        const secQs = PREP_QUESTIONS.filter(q => q.sector === sec.id);
        const solvedInSec = secQs.filter(q => state.solvedIds.has(q.id)).length;
        hdr.textContent = `${sec.icon || "✈️"} Sektor ${sec.id} (${sec.mockRef || "Q" + sec.id}): ${sec.name} — ${solvedInSec}/${secQs.length}`;
        grid.appendChild(hdr);

        secQs.forEach(q => {
          const cell = document.createElement("button");
          cell.className = "map-cell";
          if (state.solvedIds.has(q.id)) cell.classList.add("solved");
          if (q.id === state.activeQuestionId) cell.classList.add("current");
          cell.textContent = String(q.id);
          cell.title = `#${q.id}: ${q.title} (${q.difficulty})`;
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

  function checkTriggerEvent() {
    const events = (DB && DB.officeEvents) || [];
    const solvedCount = state.solvedIds.size;
    const evt = events.find(e => !state.resolvedEventIds.has(e.id) && solvedCount >= (e.triggerAfterQuestion || 0));
    if (evt) openEventModal(evt);
  }

  function openNextOrRandomEvent() {
    const events = (DB && DB.officeEvents) || [];
    if (events.length === 0) return;
    const evt = events.find(e => !state.resolvedEventIds.has(e.id)) || events[0];
    openEventModal(evt);
  }

  function openEventModal(evt) {
    if (!evt) return;
    state.pendingEvent = evt;
    const modal = $("eventModal");
    if (!modal) return;

    if ($("eventModalTitle")) $("eventModalTitle").textContent = evt.title || "SkyLink Voqeasi";
    if ($("eventAvatar")) $("eventAvatar").textContent = evt.avatar || "🏛️";
    if ($("eventSpeakerName")) $("eventSpeakerName").textContent = evt.speaker || "PROFESSOR ATLAS";
    if ($("eventSpeakerRole")) $("eventSpeakerRole").textContent = evt.role || "WIUT Bosh Imtihonchisi";
    if ($("eventNarrative")) $("eventNarrative").textContent = evt.narrative || "";

    const choicesDiv = $("eventChoicesContainer");
    const outcomeBox = $("eventOutcomeBox");
    if (outcomeBox) {
      outcomeBox.style.display = "none";
      outcomeBox.className = "feedback-box";
      outcomeBox.innerHTML = "";
    }

    if (choicesDiv) {
      choicesDiv.innerHTML = "";
      (evt.choices || []).forEach(ch => {
        const btn = document.createElement("button");
        btn.className = "event-choice-btn";
        btn.textContent = ch.label;
        btn.onclick = () => {
          state.resolvedEventIds.add(evt.id);
          if (ch.isCorrect) state.capital += (ch.bonus || 50);
          saveProgress();
          renderHUD();
          if (outcomeBox) {
            outcomeBox.style.display = "block";
            outcomeBox.className = `feedback-box ${ch.isCorrect ? "success" : "error"}`;
            outcomeBox.innerHTML = escapeHtml(ch.outcome || "");
          }
        };
        choicesDiv.appendChild(btn);
      });
    }

    modal.classList.add("open");
  }

  function updateTicker(speaker, message) {
    if ($("tickerSpeaker")) $("tickerSpeaker").textContent = speaker;
    if ($("tickerMessage")) $("tickerMessage").textContent = message;
  }

  function renderAll() {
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

    loadProgress();

    if (window.CyberArena2D) {
      arena = new window.CyberArena2D("gameCanvas");
      arena.onTriggerEvent = openNextOrRandomEvent;
    }

    // Wire buttons
    if ($("btnRunSql")) $("btnRunSql").onclick = runUserQuery;
    if ($("btnShowHint")) $("btnShowHint").onclick = showHint;
    if ($("btnPreviewExpected")) $("btnPreviewExpected").onclick = previewExpected;
    if ($("btnRevealAnswer")) $("btnRevealAnswer").onclick = revealAnswer;
    if ($("btnPrevQ")) $("btnPrevQ").onclick = () => navigatePrevNext(-1);
    if ($("btnNextQ")) $("btnNextQ").onclick = () => navigatePrevNext(1);
    if ($("btnToggleMockExam")) $("btnToggleMockExam").onclick = toggleMockMode;
    if ($("btnOpenMap")) $("btnOpenMap").onclick = openMapModal;
    if ($("btnCloseMapModal")) $("btnCloseMapModal").onclick = () => $("mapModal").classList.remove("open");
    if ($("btnTriggerEvent")) $("btnTriggerEvent").onclick = openNextOrRandomEvent;
    if ($("btnQuickEvent")) $("btnQuickEvent").onclick = openNextOrRandomEvent;
    if ($("btnCloseEventModal")) $("btnCloseEventModal").onclick = () => $("eventModal").classList.remove("open");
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

    // Telegram WebApp adaptation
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
