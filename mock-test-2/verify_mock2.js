/**
 * End-to-end verification suite for Mock Test 2.0 (Hard Edition):
 * - 14 SkyLink tables
 * - 500 hard prep questions across 10 sectors (50 each)
 * - 10 Official Mock 2.0 Simulator questions (100 marks)
 * - Trilingual fields (title/titleEn/titleRu, taskUz/taskEn/taskRu)
 * - Trilingual clause-by-clause SQL explainer across all 510 x 3 views
 * - Negative regression checks (Mock 2.0 Q5 LEFT JOIN WHERE trap, Q10 index order)
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const mock2Dir = __dirname;
const rootDir = path.resolve(mock2Dir, "..");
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
loadFile(path.join(mock2Dir, "data/mock2_db_override.js"));
loadFile(path.join(mock1Dir, "data/skylink_sql_engine.js"));
loadFile(path.join(mock1Dir, "data/sql_explainer.js"));
loadFile(path.join(rootDir, "database_sql_diagnostics.js"));

for (let s = 1; s <= 10; s++) {
  loadFile(path.join(mock2Dir, `data/questions_s${s}.js`));
}

const DB = context.SKYLINK_DB || context.COMPANY_DB;
const SQL = context.SQL_GRADER || context.SKYLINK_SQL_ENGINE;
const EXPLAINER = context.SKYLINK_SQL_EXPLAINER;

assert(DB, "SKYLINK_DB must be loaded");
assert(SQL, "SKYLINK_SQL_ENGINE must be loaded");
assert(EXPLAINER, "SKYLINK_SQL_EXPLAINER must be loaded");

// 1. Verify all 14 tables
const expectedTables = [
  "aircraft", "aircraft_type", "employee", "salary_band", "job_applicant",
  "airport", "country", "route", "flight", "maintenance_event",
  "crew_assignment", "booking", "ticket", "passenger"
];
expectedTables.forEach(t => {
  assert(Array.isArray(DB[t]) && DB[t].length > 0, `Table ${t} must be non-empty`);
});

// 2. Verify Mock 2.0 sectors & 10 official questions
assert(Array.isArray(DB.sectors) && DB.sectors.length === 10, "Must have 10 Mock 2.0 sectors");
assert(Array.isArray(DB.officialMockQuestions) && DB.officialMockQuestions.length === 10, "Must have 10 Mock 2.0 officialMockQuestions");

let allPrep = [];
for (let s = 1; s <= 10; s++) {
  const arr = context[`QUESTIONS_S${s}`];
  assert(Array.isArray(arr) && arr.length === 50, `QUESTIONS_S${s} must have 50 questions (got ${arr && arr.length})`);
  arr.forEach((q, idx) => {
    const expectedId = (s - 1) * 50 + idx + 1;
    assert.strictEqual(q.id, expectedId, `Question ID mismatch at S${s}[${idx}]`);
    assert.strictEqual(q.sector, s, `Question #${q.id} sector mismatch`);
    assert(q.title && q.titleEn && q.titleRu, `Question #${q.id} missing trilingual title`);
    assert(q.taskUz && q.taskEn && q.taskRu && q.expectedSql, `Question #${q.id} missing required trilingual task/expectedSql`);
  });
  allPrep = allPrep.concat(arr);
}
assert.strictEqual(allPrep.length, 500, "Total Mock 2.0 prep questions must be 500");

// 3. Execute & self-compare all 500 prep questions
let prepFailures = 0;
allPrep.forEach(q => {
  SQL.resetPlannerState();
  const res1 = SQL.execute(q.expectedSql);
  if (!res1 || !res1.success) {
    console.error(`FAIL Q#${q.id} (${q.title}) execute error: ${res1 && res1.error}`);
    prepFailures++;
    return;
  }
  const isDDL = /^\s*(?:CREATE|DROP|ANALYZE)\b/i.test(q.expectedSql);
  if (!isDDL && (!res1.rows || res1.rows.length === 0)) {
    console.error(`FAIL Q#${q.id} (${q.title}) returned 0 rows`);
    prepFailures++;
    return;
  }
  SQL.resetPlannerState();
  const res2 = SQL.execute(q.expectedSql);
  const cmp = SQL.compareResults(res2, res1, q);
  if (!cmp.match) {
    console.error(`FAIL Q#${q.id} (${q.title}) self-compare: ${cmp.message}`);
    prepFailures++;
  }
});
assert.strictEqual(prepFailures, 0, `${prepFailures} Mock 2.0 prep question(s) failed`);

// 4. Execute & self-compare all 10 official Mock 2.0 questions
let mockFailures = 0;
DB.officialMockQuestions.forEach(mq => {
  SQL.resetPlannerState();
  const res1 = SQL.execute(mq.expectedSql);
  const isDDL = /^\s*(?:CREATE|DROP|ANALYZE)\b/i.test(mq.expectedSql);
  if (!res1 || !res1.success || (!isDDL && (!res1.rows || res1.rows.length === 0))) {
    console.error(`FAIL Official Mock 2.0 Q${mq.id}: ${(res1 && res1.error) || "0 rows"}`);
    mockFailures++;
    return;
  }
  SQL.resetPlannerState();
  const res2 = SQL.execute(mq.expectedSql);
  const cmp = SQL.compareResults(res2, res1, mq);
  if (!cmp.match) {
    console.error(`FAIL Official Mock 2.0 Q${mq.id} self-compare: ${cmp.message}`);
    mockFailures++;
  }
});
assert.strictEqual(mockFailures, 0, `${mockFailures} Official Mock 2.0 question(s) failed`);

// 5. Verify trilingual SQL Explainer renders cleanly for all 510 x 3
let explainFailures = 0;
[...allPrep, ...DB.officialMockQuestions].forEach(q => {
  ["uz", "ru", "en"].forEach(lang => {
    const html = EXPLAINER.renderExplanationHTML(q, lang);
    if (typeof html !== "string" || html.length < 40) {
      console.error(`FAIL Explainer on Q#${q.id} (${lang})`);
      explainFailures++;
    }
  });
});
assert.strictEqual(explainFailures, 0, `${explainFailures} explainer render(s) failed`);

// 6. Negative regression checks
// Mock 2.0 Q5 LEFT JOIN WHERE trap: moving filters into WHERE must fail
const mq5 = DB.officialMockQuestions.find(q => q.id === 5);
SQL.resetPlannerState();
const expQ5 = SQL.execute(mq5.expectedSql);
SQL.resetPlannerState();
const badQ5 = SQL.execute(`
  SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS active_hub_fleet,
         COUNT(DISTINCT a.home_base) AS hub_count,
         COALESCE(STRING_AGG(a.registration || ' (' || a.home_base || ')', ', ' ORDER BY a.registration), '') AS fleet_list
  FROM aircraft_type t
  LEFT JOIN aircraft a ON a.type_code = t.type_code
  WHERE a.home_base IN ('LHR', 'MAN') AND a.status = 'ACTIVE'
  GROUP BY t.type_code, t.manufacturer, t.model
  ORDER BY active_hub_fleet DESC, t.type_code ASC
`);
assert.strictEqual(SQL.compareResults(badQ5, expQ5, mq5).match, false, "Mock 2.0 Q5 WHERE trap must be rejected");

// Mock 2.0 Q10 reversed index column order or missing WHERE predicate must fail
const mq10 = DB.officialMockQuestions.find(q => q.id === 10);
SQL.resetPlannerState();
const expQ10 = SQL.execute(mq10.expectedSql);
SQL.resetPlannerState();
const badQ10 = SQL.execute(`CREATE INDEX ix_bad ON flight(scheduled_departure, aircraft_id)`);
assert.strictEqual(SQL.compareResults(badQ10, expQ10, mq10).match, false, "Wrong index order/predicate must be rejected");

console.log("ALL MOCK 2.0 CHECKS PASSED: 14 tables verified, 500/500 hard prep + 10/10 Official Mock 2.0 passed, 1530/1530 trilingual explainers passed, negative regression checks passed.");
