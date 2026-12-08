/**
 * Full verification suite for Mock Test Prep (500 Prep + 10 Official Mock Questions).
 */
const assert = require("assert");
const path = require("path");
const fs = require("fs");
const vm = require("vm");

const rootDir = path.resolve(__dirname, "..");

const context = {
  window: {},
  global: {},
  console,
  Math,
  Date,
  Array,
  Object,
  String,
  Number,
  Boolean,
  Set,
  Map,
  RegExp,
  JSON,
  parseInt,
  parseFloat,
  isNaN,
  isFinite
};
context.window = context;
context.global = context;

function loadScript(relPath) {
  const fullPath = path.join(__dirname, relPath);
  const code = fs.readFileSync(fullPath, "utf8");
  vm.runInNewContext(code, context, { filename: fullPath });
}

loadScript("data/skylink_db.js");
loadScript("data/skylink_sql_engine.js");
for (let s = 1; s <= 10; s++) {
  loadScript(`data/questions_s${s}.js`);
}

const DB = context.SKYLINK_DB || context.COMPANY_DB;
const SQL = context.SQL_GRADER || context.SKYLINK_SQL_ENGINE;

assert(DB, "SKYLINK_DB must be loaded");
assert(SQL, "SQL_GRADER must be loaded");

// 1. Verify all 14 tables exist and have data
const expectedTables = [
  "aircraft", "aircraft_type", "employee", "salary_band", "job_applicant",
  "airport", "country", "route", "flight", "maintenance_event",
  "crew_assignment", "booking", "ticket", "passenger"
];
expectedTables.forEach(t => {
  assert(Array.isArray(DB[t]) && DB[t].length > 0, `Table ${t} must be non-empty`);
});

// 2. Verify sectors and 500 questions
assert(Array.isArray(DB.sectors) && DB.sectors.length === 10, "Must have 10 sectors");
assert(Array.isArray(DB.officialMockQuestions) && DB.officialMockQuestions.length === 10, "Must have 10 officialMockQuestions");

let allPrep = [];
for (let s = 1; s <= 10; s++) {
  const arr = context[`QUESTIONS_S${s}`];
  assert(Array.isArray(arr) && arr.length === 50, `QUESTIONS_S${s} must have 50 questions (got ${arr && arr.length})`);
  arr.forEach((q, idx) => {
    const expectedId = (s - 1) * 50 + idx + 1;
    assert.strictEqual(q.id, expectedId, `Question ID mismatch at S${s}[${idx}]: got ${q.id}, expected ${expectedId}`);
    assert.strictEqual(q.sector, s, `Question #${q.id} sector mismatch: got ${q.sector}, expected ${s}`);
    assert(q.title && q.taskUz && q.expectedSql, `Question #${q.id} missing required fields`);
  });
  allPrep = allPrep.concat(arr);
}
assert.strictEqual(allPrep.length, 500, "Total prep questions must be 500");

// 3. Execute & self-compare all 500 prep questions
let prepFailures = 0;
allPrep.forEach(q => {
  SQL.resetPlannerState();
  const res1 = SQL.execute(q.expectedSql);
  if (!res1.success) {
    console.error(`FAIL Q#${q.id} (${q.title}) execute error: ${res1.error}`);
    prepFailures++;
    return;
  }
  if (!res1.rows || res1.rows.length === 0) {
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
assert.strictEqual(prepFailures, 0, `${prepFailures} prep question(s) failed`);

// 4. Execute & self-compare all 10 official mock questions
let mockFailures = 0;
DB.officialMockQuestions.forEach(mq => {
  SQL.resetPlannerState();
  const res1 = SQL.execute(mq.expectedSql);
  if (!res1.success || !res1.rows || res1.rows.length === 0) {
    console.error(`FAIL Official Mock Q${mq.id}: ${res1.error || "0 rows"}`);
    mockFailures++;
    return;
  }
  SQL.resetPlannerState();
  const res2 = SQL.execute(mq.expectedSql);
  const cmp = SQL.compareResults(res2, res1, mq);
  if (!cmp.match) {
    console.error(`FAIL Official Mock Q${mq.id} self-compare: ${cmp.message}`);
    mockFailures++;
  }
});
assert.strictEqual(mockFailures, 0, `${mockFailures} official mock question(s) failed`);

// 5. Negative regression checks
// Mock Q5 LEFT JOIN WHERE trap: filtering a.home_base = 'LHR' in WHERE must NOT match official Q5
const mq5 = DB.officialMockQuestions.find(q => q.id === 5);
SQL.resetPlannerState();
const expQ5 = SQL.execute(mq5.expectedSql);
SQL.resetPlannerState();
const badQ5 = SQL.execute(`
  SELECT e.employee_id, e.first_name || ' ' || e.last_name AS full_name,
         COUNT(f.flight_id) AS assigned_lhr_flights,
         ROUND(AVG(EXTRACT(EPOCH FROM (f.actual_dep - f.sched_dep)) / 60), 1) AS avg_dep_delay_min
  FROM employee e
  LEFT JOIN crew_assignment ca ON e.employee_id = ca.employee_id
  LEFT JOIN flight f ON ca.flight_id = f.flight_id AND EXTRACT(YEAR FROM f.sched_dep) = 2026 AND EXTRACT(MONTH FROM f.sched_dep) = 4
  LEFT JOIN route r ON f.route_id = r.route_id
  LEFT JOIN airport a ON r.origin_code = a.airport_code
  WHERE e.role = 'Captain' AND a.home_base = 'LHR'
  GROUP BY e.employee_id, e.first_name, e.last_name
  ORDER BY assigned_lhr_flights DESC, e.last_name
`);
const cmpBadQ5 = SQL.compareResults(badQ5, expQ5, mq5);
assert.strictEqual(cmpBadQ5.match, false, "LEFT JOIN WHERE trap must be rejected");

// Mock Q10 wrong index column must be rejected
const mq10 = DB.officialMockQuestions.find(q => q.id === 10);
SQL.resetPlannerState();
const expQ10 = SQL.execute(mq10.expectedSql);
SQL.resetPlannerState();
const badQ10 = SQL.execute(`CREATE INDEX ix_bad ON flight (aircraft_id, sched_dep)`);
const cmpBadQ10 = SQL.compareResults(badQ10, expQ10, mq10);
assert.strictEqual(cmpBadQ10.match, false, "Wrong index column order must be rejected");

// Diagnostics legacy conflict check: verify DatabaseSQLDiagnostics does not trigger false 'employee' -> 'emp' warning when sector is set
const diagCode = fs.readFileSync(path.join(rootDir, "database_sql_diagnostics.js"), "utf8");
vm.runInNewContext(diagCode, context);
const diagResult = context.DatabaseSQLDiagnostics.diagnose(
  "SELECT employee_id, first_name FROM employee WHERE role = 'Captain'",
  { id: 1, sector: 1, expectedSql: mq5.expectedSql },
  "dml"
);
assert.strictEqual(diagResult.passed, true, "DatabaseSQLDiagnostics should not flag SkyLink 'employee' table when sector is provided");

console.log(`ALL CHECKS PASSED: 14 tables verified, 500/500 prep questions passed, 10/10 official mock questions passed, negative regression & diagnostics checks passed.`);
