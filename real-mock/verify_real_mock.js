/**
 * Full verification suite for Real Mock Exams (10 Exams x 10 Questions = 100 Questions).
 */
const assert = require("assert");
const path = require("path");
const fs = require("fs");
const vm = require("vm");

const context = {
  window: {}, global: {}, console, Math, Date, Array, Object, String, Number, Boolean,
  Set, Map, RegExp, JSON, parseInt, parseFloat, isNaN, isFinite
};
context.window = context; context.global = context;

function loadScript(relPath) {
  const fullPath = path.join(__dirname, relPath);
  const code = fs.readFileSync(fullPath, "utf8");
  vm.runInNewContext(code, context, { filename: fullPath });
}

loadScript("../mock-test/data/skylink_db.js");
loadScript("data/real_mock_db_override.js");
loadScript("../mock-test/data/skylink_sql_engine.js");
loadScript("../mock-test/data/sql_explainer.js");
loadScript("../database_sql_diagnostics.js");

for (let s = 1; s <= 10; s++) {
  loadScript(`data/questions_s${s}.js`);
}

const DB = context.SKYLINK_DB;
const SQL = context.SKYLINK_SQL_ENGINE;
const EXPLAINER = context.SKYLINK_SQL_EXPLAINER;

assert(Array.isArray(DB.sectors) && DB.sectors.length === 10, "Must have 10 Mock Exam tabs");

let allQuestions = [];
const sqlSet = new Set();

for (let s = 1; s <= 10; s++) {
  const arr = context[`QUESTIONS_S${s}`];
  assert(Array.isArray(arr) && arr.length === 10, `Mock ${s} must have 10 questions`);
  const marksTotal = arr.reduce((acc, q) => acc + q.marks, 0);
  assert.strictEqual(marksTotal, 100, `Mock ${s} must sum to 100 marks (got ${marksTotal})`);

  arr.forEach((q, idx) => {
    const expectedId = (s - 1) * 10 + idx + 1;
    assert.strictEqual(q.id, expectedId, `ID mismatch at Mock ${s} Q${idx + 1}`);
    assert.strictEqual(q.sector, s, `Sector mismatch on #${q.id}`);
    assert(q.taskEn && q.taskEn.includes("Use tables:"), `Missing English exam prompt/tables on #${q.id}`);
    assert(!sqlSet.has(q.expectedSql), `Duplicate expectedSql on #${q.id}`);
    sqlSet.add(q.expectedSql);

    // Ensure prompts remain strictly English
    assert.strictEqual(q.taskUz, q.taskEn, `Question #${q.id} prompt should stay in English`);

    // 1. Execute + self-compare
    SQL.resetPlannerState();
    const resExp = SQL.execute(q.expectedSql);
    assert(resExp.success && resExp.rows.length > 0, `Mock ${s} Q${idx + 1} (#${q.id}) failed or returned 0 rows: ${resExp.error || ""}`);

    // 2. Quote-safe lowercase test
    let low = "", inQ = null;
    for (let i = 0; i < q.expectedSql.length; i++) {
      const ch = q.expectedSql[i];
      if (!inQ && (ch === "'" || ch === '"')) { inQ = ch; low += ch; }
      else if (inQ && ch === inQ) { inQ = null; low += ch; }
      else low += inQ ? ch : ch.toLowerCase();
    }
    SQL.resetPlannerState();
    const resLow = SQL.execute(low);
    const cmp = SQL.compareResults(resLow, resExp, q);
    assert(cmp.match, `Lowercase mismatch on #${q.id}: ${cmp.message}`);

    // 3. Diagnostics check
    if (!/^\s*(CREATE|EXPLAIN)\b/i.test(low)) {
      const diag = context.DatabaseSQLDiagnostics.diagnose(low, { ...q, sector: q.sector || q.id }, "dml");
      assert(diag.passed, `Diagnostics rejected lowercase #${q.id}: ${diag.errors.map(e => e.message).join("; ")}`);
    }

    // 4. Explainer check
    const html = EXPLAINER.renderExplanationHTML(q, "en");
    assert(html && html.length > 40, `Explainer empty on #${q.id}`);
  });
  allQuestions = allQuestions.concat(arr);
}

assert.strictEqual(allQuestions.length, 100, "Total Real Mock questions must be 100");
console.log("ALL REAL MOCK CHECKS PASSED: 10 Exams x 10 Questions = 100 Questions (100 Marks each), English prompts, lowercase & explainer checks passed!");
