/**
 * End-to-end verification suite for W6 For Mock Practice (250 Questions):
 * - 14 SkyLink tables
 * - Sector 1: 50 Non-Correlated Subqueries (IDs 1..50)
 * - Sector 2: 50 Correlated Subqueries & EXISTS (IDs 51..100)
 * - Sector 3: 50 Set Operators UNION / INTERSECT / EXCEPT (IDs 101..150)
 * - Sector 4: 100 W6 Master Synthesis questions (IDs 151..250)
 * - Zero duplicate SQLs, zero empty results, 750/750 trilingual explainers
 * - Clean EN/RU check (no Uzbek prose leaked into taskEn/taskRu)
 * - Negative regression test verifying NOT IN NULL trap fails with 0 rows while IS NOT NULL passes
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const w6Dir = __dirname;
const rootDir = path.resolve(w6Dir, "..");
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
loadFile(path.join(w6Dir, "data/w6_mock_db_override.js"));
loadFile(path.join(mock1Dir, "data/skylink_sql_engine.js"));
loadFile(path.join(mock1Dir, "data/sql_explainer.js"));

for (let s = 1; s <= 4; s++) {
  loadFile(path.join(w6Dir, `data/questions_s${s}.js`));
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
assert(Array.isArray(DB.sectors) && DB.sectors.length === 4, "Must have 4 W6 For Mock sectors");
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
    assert(!/\b(chiqaring|toping|jadval|ustun|hamda)\b/i.test(q.taskEn), `Uzbek leak detected in taskEn at Q#${q.id}: ${q.taskEn}`);
    assert(!/\b(chiqaring|toping|jadval|ustun|hamda)\b/i.test(q.taskRu), `Uzbek leak detected in taskRu at Q#${q.id}: ${q.taskRu}`);
    const sqlKey = q.expectedSql.replace(/\s+/g, " ").trim().toLowerCase();
    assert(!uniqueSqls.has(sqlKey), `Duplicate SQL at Q#${q.id}: ${sqlKey}`);
    uniqueSqls.add(sqlKey);
  });
  allQ = allQ.concat(arr);
}
assert.strictEqual(allQ.length, 250, "Total W6 For Mock questions must be 250");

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
assert.strictEqual(failures, 0, `${failures} W6 For Mock question(s) failed`);

// 4. Trilingual SQL Explainer check across 250 x 3 = 750 renders
let expFails = 0;
allQ.forEach(q => {
  ["uz", "ru", "en"].forEach(lang => {
    const html = EXPLAINER.renderExplanationHTML(q, lang);
    if (typeof html !== "string" || html.length < 40) expFails++;
  });
});
assert.strictEqual(expFails, 0, `${expFails} explainer failure(s)`);

// 5. Negative regression test: NOT IN NULL trap returns 0 rows vs safe IS NOT NULL returns rows
const notInSafeQ = allQ.find(q => /NOT IN\s*\(\s*SELECT\s+manager_id\s+FROM\s+employee\s+WHERE\s+manager_id\s+IS\s+NOT\s+NULL/i.test(q.expectedSql));
assert(notInSafeQ, "Expected a NOT IN (SELECT manager_id FROM employee WHERE manager_id IS NOT NULL) question in S1");
SQL.resetPlannerState();
const safeRes = SQL.execute(notInSafeQ.expectedSql);
assert(safeRes && safeRes.success && safeRes.rows.length > 0, "Safe NOT IN with IS NOT NULL must return rows");

SQL.resetPlannerState();
const nullTrapRes = SQL.execute("SELECT emp_id, first_name, last_name, job_title FROM employee WHERE emp_id NOT IN (SELECT manager_id FROM employee)");
assert.strictEqual(nullTrapRes.rows.length, 0, "SQL 3-valued NULL trap: NOT IN without IS NOT NULL must return 0 rows");
assert.strictEqual(SQL.compareResults(nullTrapRes, safeRes, notInSafeQ).match, false, "NOT IN NULL trap query must fail comparison against safe query");

console.log("ALL W6 FOR MOCK CHECKS PASSED: 250/250 unique questions (50 Non-Correlated + 50 Correlated/EXISTS + 50 Set Ops + 100 Master Synthesis), 750/750 explainers, clean EN/RU & NOT IN NULL trap test passed.");
