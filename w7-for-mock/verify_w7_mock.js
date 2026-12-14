/**
 * End-to-end verification suite for W7 For Mock Practice (250 Questions):
 * - 14 SkyLink tables
 * - Sector 1: 50 Window Foundations (IDs 1..50)
 * - Sector 2: 50 LAG/LEAD, Sliding Frames, CTEs & WITH RECURSIVE (IDs 51..100)
 * - Sector 3: 50 Query Optimization, Indexes & EXPLAIN (ANALYZE, BUFFERS) (IDs 101..150)
 * - Sector 4: 100 W7 Master Synthesis & Exam Q9+Q10 Arena (IDs 151..250)
 * - Zero duplicate SQLs, zero empty results, 750/750 trilingual explainers
 * - Clean EN/RU check (no Uzbek prose leaked into taskEn/taskRu)
 * - Negative regression tests:
 *   1) LAST_VALUE without RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING fails comparison
 *   2) Composite index with low-selectivity status first fails ESR comparison
 *   3) Sliding frame ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING returns NULL on row 0
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const w7Dir = __dirname;
const rootDir = path.resolve(w7Dir, "..");
const mock1Dir = path.join(rootDir, "mock-test");

const context = {
  window: {},
  global: {},
  console,
  Math, Date, Array, Object, String, Number, Boolean, Set, Map, RegExp, JSON,
  parseInt, parseFloat, isNaN, isFinite
};
context.window = context;
context.global = context;

function loadFile(absPath) {
  const code = fs.readFileSync(absPath, "utf8");
  vm.runInNewContext(code, context, { filename: absPath });
}

loadFile(path.join(mock1Dir, "data/skylink_db.js"));
loadFile(path.join(w7Dir, "data/w7_mock_db_override.js"));
loadFile(path.join(mock1Dir, "data/skylink_sql_engine.js"));
loadFile(path.join(mock1Dir, "data/sql_explainer.js"));

for (let s = 1; s <= 4; s++) {
  loadFile(path.join(w7Dir, `data/questions_s${s}.js`));
}

const DB = context.SKYLINK_DB || context.COMPANY_DB;
const SQL = context.SQL_GRADER || context.SKYLINK_SQL_ENGINE;
const EXPLAINER = context.SKYLINK_SQL_EXPLAINER;

assert(DB, "SKYLINK_DB must be loaded");
assert(SQL, "SKYLINK_SQL_ENGINE must be loaded");
assert(EXPLAINER, "SKYLINK_SQL_EXPLAINER must be loaded");

// 1. 14 tables check
const expectedTables = [
  "aircraft", "aircraft_type", "employee", "salary_band", "job_applicant",
  "airport", "country", "route", "flight", "maintenance_event",
  "crew_assignment", "booking", "ticket", "passenger"
];
expectedTables.forEach(t => {
  assert(Array.isArray(DB[t]) && DB[t].length > 0, `Table ${t} must be non-empty`);
});

// 2. Verify 4 sectors (50 + 50 + 50 + 100 = 250), zero duplicate SQLs, and clean i18n
assert(Array.isArray(DB.sectors) && DB.sectors.length === 4, "Must have 4 W7 For Mock sectors");
const expectedCounts = { 1: 50, 2: 50, 3: 50, 4: 100 };
const uniqueSqls = new Set();
let allQ = [];
let runningId = 1;

for (let s = 1; s <= 4; s++) {
  const arr = context[`QUESTIONS_S${s}`];
  assert(Array.isArray(arr) && arr.length === expectedCounts[s], `QUESTIONS_S${s} must have ${expectedCounts[s]} questions (got ${arr && arr.length})`);
  arr.forEach(q => {
    assert.strictEqual(q.id, runningId++, `Question ID mismatch in S${s}`);
    assert.strictEqual(q.sector, s, `Question #${q.id} sector mismatch`);
    assert(q.title && q.titleEn && q.titleRu, `Question #${q.id} missing trilingual title`);
    assert(q.taskUz && q.taskEn && q.taskRu && q.expectedSql, `Question #${q.id} missing trilingual prompt/SQL`);
    assert(!/\b(chiqaring|toping|jadval|ustun|hamda|guruhlang)\b/i.test(q.taskEn), `Uzbek leak detected in taskEn at Q#${q.id}: ${q.taskEn}`);
    assert(!/\b(chiqaring|toping|jadval|ustun|hamda|guruhlang)\b/i.test(q.taskRu), `Uzbek leak detected in taskRu at Q#${q.id}: ${q.taskRu}`);
    const sqlKey = q.expectedSql.replace(/\s+/g, " ").trim().toLowerCase();
    assert(!uniqueSqls.has(sqlKey), `Duplicate SQL at Q#${q.id}: ${sqlKey}`);
    uniqueSqls.add(sqlKey);
  });
  allQ = allQ.concat(arr);
}
assert.strictEqual(allQ.length, 250, "Total W7 For Mock questions must be 250");

// 3. Execute & self-compare all 250 questions
let failures = 0;
allQ.forEach(q => {
  SQL.resetPlannerState();
  const res1 = SQL.execute(q.expectedSql);
  if (!res1 || !res1.success || !res1.rows || res1.rows.length === 0) {
    console.error(`FAIL Q#${q.id}: ${(res1 && res1.error) || "0 rows"}`);
    failures++;
    return;
  }
  SQL.resetPlannerState();
  const res2 = SQL.execute(q.expectedSql);
  const cmp = SQL.compareResults(res2, res1, q);
  if (!cmp.match) {
    console.error(`FAIL Q#${q.id} self-compare: ${cmp.message}`);
    failures++;
  }
});
assert.strictEqual(failures, 0, `${failures} W7 For Mock question(s) failed`);

// 4. Trilingual SQL Explainer check across 250 x 3 = 750 renders
let expFails = 0;
allQ.forEach(q => {
  ["uz", "ru", "en"].forEach(lang => {
    const html = EXPLAINER.renderExplanationHTML(q, lang);
    if (typeof html !== "string" || html.length < 40) expFails++;
  });
});
assert.strictEqual(expFails, 0, `${expFails} explainer failure(s)`);

// 5. Negative regression tests:
// 5a) LAST_VALUE without UNBOUNDED FOLLOWING fails comparison against true LAST_VALUE
const lvQ = allQ.find(q => /LAST_VALUE\(/i.test(q.expectedSql) && /UNBOUNDED\s+FOLLOWING/i.test(q.expectedSql) && /job_title/i.test(q.expectedSql));
assert(lvQ, "Expected LAST_VALUE(salary) over job_title question in S1");
SQL.resetPlannerState();
const lvExp = SQL.execute(lvQ.expectedSql);
SQL.resetPlannerState();
const lvBad = SQL.execute("SELECT emp_id, last_name, job_title, hire_date, salary, FIRST_VALUE(salary) OVER (PARTITION BY job_title ORDER BY hire_date ASC, emp_id ASC) AS oldest_hire_sal, LAST_VALUE(salary) OVER (PARTITION BY job_title ORDER BY hire_date ASC, emp_id ASC) AS newest_hire_sal FROM employee ORDER BY job_title ASC, hire_date ASC, emp_id ASC");
assert.strictEqual(SQL.compareResults(lvBad, lvExp, lvQ).match, false, "LAST_VALUE without UNBOUNDED FOLLOWING must fail comparison");

// 5b) Low-selectivity status first fails ESR composite index test
const esrQ = allQ.find(q => /CREATE INDEX idx_flt_sched_status ON flight\(scheduled_departure, status\)/i.test(q.expectedSql));
assert(esrQ, "Expected selectivity index question idx_flt_sched_status in S3");
SQL.resetPlannerState();
const esrExp = SQL.execute(esrQ.expectedSql);
SQL.resetPlannerState();
const esrBad = SQL.execute("CREATE INDEX idx_flt_bad ON flight(status, scheduled_departure)");
assert.strictEqual(SQL.compareResults(esrBad, esrExp, esrQ).match, false, "Low-selectivity status-first index must fail ESR test");

// 5c) Sliding frame 3 PRECEDING AND 1 PRECEDING produces NULL on first row
const slideQ = allQ.find(q => /ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING/i.test(q.expectedSql) && /maintenance_event/i.test(q.expectedSql));
assert(slideQ, "Expected sliding 3 PRECEDING AND 1 PRECEDING question in S2");
SQL.resetPlannerState();
const slideRes = SQL.execute(slideQ.expectedSql);
assert.strictEqual(slideRes.rows[0].avg_prev_3, null, "First row avg_prev_3 must be NULL when excluding current row");

// 5d) Covering INCLUDE index fails if INCLUDE columns are omitted
const incQ = allQ.find(q => /INCLUDE\s*\(/i.test(q.expectedSql));
assert(incQ, "Expected INCLUDE covering index question in S3");
SQL.resetPlannerState();
const incExp = SQL.execute(incQ.expectedSql);
SQL.resetPlannerState();
const incBad = SQL.execute("CREATE INDEX idx_bk_bad ON booking(booked_at)");
assert.strictEqual(SQL.compareResults(incBad, incExp, incQ).match, false, "Index without INCLUDE columns must fail comparison");

// 5e) CUME_DIST produces valid > 0 and <= 100 values
const cdQ = allQ.find(q => /CUME_DIST\(/i.test(q.expectedSql));
assert(cdQ, "Expected CUME_DIST() question in S1");
SQL.resetPlannerState();
const cdRes = SQL.execute(cdQ.expectedSql);
assert(cdRes.rows.every(r => r.sal_cume_dist > 0 && r.sal_cume_dist <= 100), "CUME_DIST*100 must stay in (0, 100]");

console.log("ALL W7 FOR MOCK CHECKS PASSED: 250/250 unique questions (50 Window + 50 Navigation/CTE/Recursive + 50 Indexes/EXPLAIN + 100 Exam Q9+Q10 Synthesis), 750/750 explainers, clean EN/RU & all W7 regression checks passed.");
