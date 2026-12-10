/**
 * End-to-end verification suite for W5 For Mock Practice (250 Questions):
 * - 14 SkyLink tables
 * - Sector 1: 50 WHERE vs ON questions (IDs 1..50)
 * - Sector 2: 50 GROUP BY questions (IDs 51..100)
 * - Sector 3: 50 HAVING questions (IDs 101..150)
 * - Sector 4: 100 All Combined Master Synthesis questions (IDs 151..250)
 * - Zero duplicate SQLs, zero empty results, 750/750 trilingual explainers
 * - Negative regression test verifying WHERE vs ON trap fails
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const w5Dir = __dirname;
const rootDir = path.resolve(w5Dir, "..");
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
loadFile(path.join(w5Dir, "data/w5_mock_db_override.js"));
loadFile(path.join(mock1Dir, "data/skylink_sql_engine.js"));
loadFile(path.join(mock1Dir, "data/sql_explainer.js"));

for (let s = 1; s <= 4; s++) {
  loadFile(path.join(w5Dir, `data/questions_s${s}.js`));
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

// 2. Verify 4 sectors (50 + 50 + 50 + 100 = 250) and 0 duplicate SQLs
assert(Array.isArray(DB.sectors) && DB.sectors.length === 4, "Must have 4 W5 For Mock sectors");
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
    const sqlKey = q.expectedSql.replace(/\s+/g, " ").trim().toLowerCase();
    assert(!uniqueSqls.has(sqlKey), `Duplicate SQL at Q#${q.id}: ${sqlKey}`);
    uniqueSqls.add(sqlKey);
  });
  allQ = allQ.concat(arr);
}
assert.strictEqual(allQ.length, 250, "Total W5 For Mock questions must be 250");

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
assert.strictEqual(failures, 0, `${failures} W5 For Mock question(s) failed`);

// 4. Trilingual SQL Explainer check across 250 x 3 = 750 renders
let expFails = 0;
allQ.forEach(q => {
  ["uz", "ru", "en"].forEach(lang => {
    const html = EXPLAINER.renderExplanationHTML(q, lang);
    if (typeof html !== "string" || html.length < 40) expFails++;
  });
});
assert.strictEqual(expFails, 0, `${expFails} explainer failure(s)`);

// 5. Negative WHERE vs ON trap check on Q#1
const q1 = allQ[0];
SQL.resetPlannerState();
const exp1 = SQL.execute(q1.expectedSql);
SQL.resetPlannerState();
const badTrap = SQL.execute(`
  SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS fleet_cnt
  FROM aircraft_type t
  LEFT JOIN aircraft a ON a.type_code = t.type_code
  WHERE a.home_base = 'LHR'
  GROUP BY t.type_code, t.model
  ORDER BY fleet_cnt DESC, t.type_code ASC
`);
assert.strictEqual(SQL.compareResults(badTrap, exp1, q1).match, false, "Moving a.home_base='LHR' to WHERE must fail WHERE vs ON test");

console.log("ALL W5 FOR MOCK CHECKS PASSED: 250/250 unique questions (50 WHERE vs ON + 50 GROUP BY + 50 HAVING + 100 Master Synthesis), 750/750 explainers, & WHERE vs ON trap check passed.");
