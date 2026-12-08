/**
 * ============================================================================
 * WIUT 5BUIS009C — SKYLINK POSTGRESQL EXAM & MOCK PREP CONTROLLER (game.js)
 * ============================================================================
 * Hayolni chalg'itmaydigan, nol animatsiyali imtihon interfeysi:
 * Savol + PostgreSQL Terminal + Tagida 2 ta tugma (Javob & Batafsil Tushuntirish).
 */
(function () {
  "use strict";

  const STORAGE_KEY = "wiut_ds_mock_test_v1";
  const MOCK_EXAM_KEY = "wiut_ds_mock_exam_10_v1";
  const DS_MOCK_PROGRESS_KEY = "DS_MOCK_PROGRESS";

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

  let DB = null;
  let SECTORS = [];
  let PREP_QUESTIONS = [];
  let OFFICIAL_MOCK_QUESTIONS = [];
  let ALL_TABLES = {};

  const state = {
    mode: "prep", // "prep" (500 savol) | "mock" (10 rasmiy savol)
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

    answerOpen: false,
    explainOpen: false
  };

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
    if (state.mode === "mock") {
      const ok = window.confirm("Rasmiy 10 ta Mock Imtihon natijalarini noldan boshlashni xohlaysizmi?");
      if (!ok) return;
      state.mockSolvedIds.clear();
      state.mockDraftSqlByQ = {};
      state.mockScoreMarks = 0;
      state.activeMockQuestionId = 1;
      saveProgress();
    } else {
      const ok = window.confirm("Mock Test (500 ta savol) bo'yicha barcha progressni noldan boshlashni xohlaysizmi?");
      if (!ok) return;
      state.solvedIds.clear();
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
    state.answerOpen = false;
    state.explainOpen = false;
    renderAll();
  }

  function renderHUD() {
    const hudSolvedLabel = $("hudSolvedLabel");
    const hudSolved = $("hudSolved");
    const hudProgressFill = $("hudProgressFill");
    const hudScorePill = $("hudScorePill");
    const hudScoreVal = $("hudScoreVal");

    if (state.mode === "mock") {
      const mCount = state.mockSolvedIds.size;
      const mTotal = OFFICIAL_MOCK_QUESTIONS.length || 10;
      if (hudSolvedLabel) hudSolvedLabel.textContent = "Rasmiy Mock:";
      if (hudSolved) hudSolved.textContent = `${mCount} / ${mTotal}`;
      if (hudProgressFill) hudProgressFill.style.width = `${Math.round((mCount / mTotal) * 100)}%`;
      if (hudScorePill) hudScorePill.style.display = "flex";
      if (hudScoreVal) hudScoreVal.textContent = `${state.mockScoreMarks} / 100 Marks`;
    } else {
      const total = PREP_QUESTIONS.length || 500;
      const solvedCount = state.solvedIds.size;
      if (hudSolvedLabel) hudSolvedLabel.textContent = "Yechilgan:";
      if (hudSolved) hudSolved.textContent = `${solvedCount} / ${total}`;
      if (hudProgressFill) hudProgressFill.style.width = `${Math.round((solvedCount / total) * 100)}%`;
      if (hudScorePill) hudScorePill.style.display = "none";
    }

    const btnMock = $("btnToggleMockExam");
    if (btnMock) {
      if (state.mode === "mock") {
        btnMock.classList.add("active");
        btnMock.textContent = "📚 500 Tayyorgarlik";
      } else {
        btnMock.classList.remove("active");
        btnMock.textContent = `🎯 Rasmiy 10 Mock (${state.mockSolvedIds.size}/10)`;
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
      btn.innerHTML = `<span>S${sec.id} • Mock Q${sec.id}</span><span class="sector-badge">${secSolved}/${secQs.length}</span>`;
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
        dot.title = `Mock Q${mq.id}: ${mq.title} (${mq.marks} ball)`;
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
      dot.textContent = String(idx + 1);
      dot.title = `#${q.id}: ${q.title}`;
      dot.onclick = () => selectQuestion(q.id);
      strip.appendChild(dot);
    });
  }

  function renderAnswerAndExplanationPanels() {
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
      btnShowAnswer.textContent = state.answerOpen ? "🔑 Javobni Yashirish" : "🔑 Javobni Ko'rish";
    }

    if (explainPanel) {
      explainPanel.classList.toggle("open", state.explainOpen);
      if (state.explainOpen) {
        explainPanel.innerHTML = window.SKYLINK_SQL_EXPLAINER
          ? window.SKYLINK_SQL_EXPLAINER.renderExplanationHTML(q)
          : `<pre>${escapeHtml(q.explanation || q.hint || "")}</pre>`;
      } else {
        explainPanel.innerHTML = "";
      }
    }
    if (btnShowExplanation) {
      btnShowExplanation.classList.toggle("open", state.explainOpen);
      btnShowExplanation.textContent = state.explainOpen ? "📖 Tushuntirishni Yopish" : "📖 Batafsil Tushuntirish";
    }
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
    const qTask = $("qTask");
    const sqlInput = $("sqlInput");

    if (state.mode === "mock") {
      const tableList = Array.isArray(q.tables)
        ? q.tables
        : String(q.tables || "").split(",").map(s => s.trim()).filter(Boolean);
      if (subTitle) subTitle.textContent = `Rasmiy WIUT SkyLink Mock Imtihoni (10 ta savol • 100 Marks)`;
      if (mockRefText) mockRefText.textContent = `Rasmiy Mock Imtihon Q${q.id} (${q.marks} Marks) • Jadvallar: ${tableList.join(", ")}`;
      if (mockProgressText) mockProgressText.textContent = `Jami ball: ${state.mockScoreMarks} / 100`;
      if (qNumberBadge) qNumberBadge.textContent = `Rasmiy Mock Q${q.id} / 10`;
      if (qDifficultyBadge) {
        qDifficultyBadge.textContent = `${q.marks} Marks`;
        qDifficultyBadge.style.color = "#d2b47c";
      }
      if (qSourceBadge) qSourceBadge.textContent = "5BUIS009C SkyLink Lab Test";
      if (qTitle) qTitle.textContent = q.title;
      if (qTask) {
        qTask.innerHTML = `<strong>Topshiriq:</strong> ${formatInlineBackticks(q.taskUz || "").replace(/\n/g, "<br>")}<br><span style="color:#7d8590;font-size:12px;">Foydalaniladigan jadvallar: <code>${escapeHtml(tableList.join(", "))}</code></span>`;
      }
      if (sqlInput) {
        sqlInput.value = state.mockDraftSqlByQ[q.id] !== undefined ? state.mockDraftSqlByQ[q.id] : "";
      }
    } else {
      const sec = SECTORS.find(s => s.id === q.sector) || { name: `Sektor ${q.sector}`, mockRef: `Mock Q${q.sector}`, subtitle: "" };
      const secQs = PREP_QUESTIONS.filter(item => item.sector === q.sector);
      const secSolved = secQs.filter(item => state.solvedIds.has(item.id)).length;
      const diffColors = { Easy: "#3fb950", Medium: "#d2b47c", Hard: "#f85149" };

      if (subTitle) subTitle.textContent = `${sec.name} (${secQs.length} ta mashq)`;
      if (mockRefText) mockRefText.textContent = `${sec.mockRef || ("Mock Q" + q.sector)} — ${sec.subtitle || sec.name}`;
      if (mockProgressText) mockProgressText.textContent = `Sektor: ${secSolved} / ${secQs.length}`;
      if (qNumberBadge) qNumberBadge.textContent = `Savol #${q.id} / ${PREP_QUESTIONS.length}`;
      if (qDifficultyBadge) {
        qDifficultyBadge.textContent = q.difficulty || `Sektor ${q.sector}`;
        qDifficultyBadge.style.color = diffColors[q.difficulty] || "#d2b47c";
      }
      if (qSourceBadge) qSourceBadge.textContent = q.source || `Mock Q${q.sector} Prep`;
      if (qTitle) qTitle.textContent = q.title;
      if (qTask) {
        const cleanTask = String(q.taskUz || q.task || "").replace(/\*\*/g, "");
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
          ? `<span>📊 Terminal Natijasi — <strong>${(state.lastResultSet.rows || []).length} ta qator</strong> qaytarildi.</span>`
          : `<span>📊 SQL Terminal Natijasi — so'rov bajarilganda natija shu yerda ko'rinadi.</span>`;
      }
      if (!state.lastResultSet) {
        container.innerHTML = `<div style="padding:20px; color:#7d8590; font-size:13px;">Hali so'rov bajarilmadi. O'ng tomondagi terminalda SQL yozib <b>▶ Tekshirish</b> tugmasini bosing.</div>`;
        return;
      }
      renderResultTable(container, state.lastResultSet);
      return;
    }

    const rows = ALL_TABLES[tableKey];
    if (!Array.isArray(rows) || rows.length === 0) {
      if (metaBar) metaBar.innerHTML = "";
      container.innerHTML = `<div style="padding:18px; color:#7d8590;">Jadval bo'sh yoki topilmadi (${escapeHtml(tableKey)}).</div>`;
      return;
    }

    const cols = Object.keys(rows[0]);
    const keyMeta = TABLE_KEYS_META[tableKey] || { pk: [], fk: [] };
    const roleDesc = (window.SKYLINK_SQL_EXPLAINER && window.SKYLINK_SQL_EXPLAINER.TABLE_ROLES[tableKey]) || "";

    if (metaBar) {
      const colPills = cols.map(c => {
        if (keyMeta.pk.includes(c)) return `<span class="col-pill pk">PK: ${escapeHtml(c)}</span>`;
        if (keyMeta.fk.includes(c)) return `<span class="col-pill fk">FK: ${escapeHtml(c)}</span>`;
        return `<span class="col-pill">${escapeHtml(c)}</span>`;
      }).join("");
      metaBar.innerHTML = `
        <div><strong>${escapeHtml(tableKey)}</strong> (${rows.length} qator)${roleDesc ? ` — <span style="color:#8b949e;">${escapeHtml(roleDesc)}</span>` : ""}</div>
        <div class="col-pills">${colPills}</div>
      `;
    }

    const MAX_PREVIEW = 100;
    const previewRows = rows.slice(0, MAX_PREVIEW);

    let html = "";
    if (rows.length > MAX_PREVIEW) {
      html += `<div style="padding:6px 10px; font-size:11px; color:#d2b47c; background:#161b22; border-bottom:1px solid #30363d;">Dastlabki ${MAX_PREVIEW} ta qator ko'rsatilmoqda (SQL dvigatelida jami ${rows.length} qator to'liq mavjud).</div>`;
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
    if (!res.success) {
      container.innerHTML = `<div style="padding:16px; color:#ffa198; font-family:var(--font-mono); font-size:12.5px;">✖ Xatolik: ${escapeHtml(res.error)}</div>`;
      return;
    }

    const rows = res.rows || [];
    const cols = res.columns || (rows[0] ? Object.keys(rows[0]) : []);
    if (rows.length === 0) {
      container.innerHTML = `<div style="padding:18px; color:#d2b47c; font-size:13px;">So'rov muvaffaqiyatli bajarildi, lekin <b>0 ta qator</b> qaytarildi.</div>`;
      return;
    }

    const banner = res.isExplain
      ? `<div style="padding:6px 10px; font-size:11px; color:#79c0ff; background:rgba(88,166,255,0.08); border-bottom:1px solid #30363d;">PostgreSQL EXPLAIN (ANALYZE, BUFFERS) Query Plan</div>`
      : res.isDdl
        ? `<div style="padding:6px 10px; font-size:11px; color:#7ee787; background:rgba(46,160,67,0.1); border-bottom:1px solid #30363d;">DDL / Planner Catalog Yangilandi (${rows.length} qator)</div>`
        : `<div style="padding:6px 10px; font-size:11px; color:#d2b47c; background:#161b22; border-bottom:1px solid #30363d;">Natija: ${rows.length} ta qator</div>`;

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
    const q = getCurrentQuestion();
    const sqlInput = $("sqlInput");
    if (!q || !sqlInput || !window.SQL_GRADER) return;

    const rawSql = sqlInput.value.trim();
    if (!rawSql) {
      showFeedback(false, "Iltimos, avval terminalga PostgreSQL so'rovini yozing!");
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
          `✓ <b>To'g'ri! Rasmiy Mock Q${q.id} (${q.marks} Marks) muvaffaqiyatli bajarildi.</b>${isFirst ? ` Umumiy Mock balingiz: <b>${state.mockScoreMarks} / 100</b>.` : ""} Natija chapdagi <b>📊 Natija</b> oynasida (${(userRes.rows || []).length} qator) ko'rsatildi.`
        );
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
          `✓ <b>To'g'ri! Savol #${q.id} muvaffaqiyatli yechildi.</b> (${state.solvedIds.size} / ${PREP_QUESTIONS.length})<br><span style="font-size:12px;">Har bir qismning vazifasini ko'rish uchun pastdagi <b>📖 Batafsil Tushuntirish</b> tugmasini bosishingiz mumkin.</span>`
        );
      }
    } else {
      showFeedback(false, `⚠ <b>Natija mos kelmadi:</b><br>${cmp.message}`);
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
    showFeedback(true, `📋 To'g'ri yechim terminalga qo'yildi. Natijani ko'rish uchun <b>▶ Tekshirish</b> tugmasini bosing.`);
  }

  function selectSector(secId) {
    if (state.mode === "mock") state.mode = "prep";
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
    const modal = $("mapModal");
    const grid = $("fullQuestionMapGrid");
    const title = $("mapModalTitle");
    if (!modal || !grid) return;

    grid.innerHTML = "";
    if (state.mode === "mock") {
      if (title) title.textContent = "Rasmiy Mock Imtihon — 10 ta Savol Xaritasi";
      OFFICIAL_MOCK_QUESTIONS.forEach(mq => {
        const cell = document.createElement("button");
        cell.type = "button";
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
        hdr.textContent = `Sektor ${sec.id} (Mock Q${sec.id}): ${sec.name} — ${solvedInSec}/${secQs.length}`;
        grid.appendChild(hdr);

        secQs.forEach(q => {
          const cell = document.createElement("button");
          cell.type = "button";
          cell.className = "map-cell";
          if (state.solvedIds.has(q.id)) cell.classList.add("solved");
          if (q.id === state.activeQuestionId) cell.classList.add("current");
          cell.textContent = String(q.id);
          cell.title = `#${q.id}: ${q.title}`;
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
