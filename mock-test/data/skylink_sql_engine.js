/**
 * ============================================================================
 * SKYLINK POSTGRESQL-COMPATIBLE IN-MEMORY SQL ENGINE & QUERY PLANNER
 * Supports CTEs, Multi-JOINs, Correlated Subqueries, Set Ops, Window Functions,
 * Date/String/Aggregate functions, CREATE INDEX, ANALYZE & EXPLAIN ANALYZE.
 * ============================================================================
 */
(function (root) {
  'use strict';

  function getDb() {
    return root.SKYLINK_DB || root.COMPANY_DB || (typeof global !== 'undefined' ? global.SKYLINK_DB : null);
  }

  // Persistent simulated index catalog for Sector 10 / Mock Q10
  const indexCatalog = new Map();
  const analyzedTables = new Set();

  function resetPlannerState() {
    indexCatalog.clear();
    analyzedTables.clear();
  }

  // ==========================================================================
  // TOKENIZER
  // ==========================================================================
  function tokenize(sql) {
    const tokens = [];
    let i = 0;
    const len = sql.length;

    while (i < len) {
      const ch = sql[i];
      if (/\s/.test(ch)) { i++; continue; }

      // Line comment --
      if (ch === '-' && sql[i + 1] === '-') {
        while (i < len && sql[i] !== '\n') i++;
        continue;
      }
      // Block comment /* ... */
      if (ch === '/' && sql[i + 1] === '*') {
        i += 2;
        while (i < len && !(sql[i] === '*' && sql[i + 1] === '/')) i++;
        i += 2;
        continue;
      }

      // Single quoted string
      if (ch === "'") {
        let j = i + 1;
        let val = '';
        while (j < len) {
          if (sql[j] === "'" && sql[j + 1] === "'") {
            val += "'";
            j += 2;
          } else if (sql[j] === "'") {
            j++;
            break;
          } else {
            val += sql[j++];
          }
        }
        tokens.push({ type: 'STRING', value: val, raw: sql.slice(i, j) });
        i = j;
        continue;
      }

      // Double quoted identifier
      if (ch === '"') {
        let j = i + 1;
        let val = '';
        while (j < len && sql[j] !== '"') {
          val += sql[j++];
        }
        if (sql[j] === '"') j++;
        tokens.push({ type: 'IDENT', value: val, quoted: true, raw: sql.slice(i, j) });
        i = j;
        continue;
      }

      // Two-char operators
      const two = sql.slice(i, i + 2);
      if (['||', '<>', '!=', '<=', '>=', '::'].includes(two)) {
        tokens.push({ type: 'OP', value: two, raw: two });
        i += 2;
        continue;
      }

      // Single-char punctuation & operators
      if ('(),.;+-*/%=<>'.includes(ch)) {
        const type = '(),.;'.includes(ch) ? ch : 'OP';
        tokens.push({ type, value: ch, raw: ch });
        i++;
        continue;
      }

      // Numbers
      if (/[0-9]/.test(ch)) {
        let j = i;
        while (j < len && /[0-9.]/.test(sql[j])) j++;
        const raw = sql.slice(i, j);
        tokens.push({ type: 'NUMBER', value: Number(raw), raw });
        i = j;
        continue;
      }

      // Identifiers / Keywords
      if (/[a-zA-Z_]/.test(ch)) {
        let j = i;
        while (j < len && /[a-zA-Z0-9_$]/.test(sql[j])) j++;
        const raw = sql.slice(i, j);
        tokens.push({ type: 'WORD', value: raw, upper: raw.toUpperCase(), raw });
        i = j;
        continue;
      }

      throw new Error(`Kutilmagan belgi: '${ch}'`);
    }
    return tokens;
  }

  // ==========================================================================
  // DATE & TIME HELPERS
  // ==========================================================================
  function parseDateMs(val) {
    if (val === null || val === undefined) return null;
    if (typeof val === 'number') return val;
    const s = String(val).trim();
    // YYYY-MM-DD or YYYY-MM-DD HH:MM:SS
    const m = s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?/);
    if (!m) return null;
    return Date.UTC(
      Number(m[1]),
      Number(m[2]) - 1,
      Number(m[3]),
      Number(m[4] || 0),
      Number(m[5] || 0),
      Number(m[6] || 0)
    );
  }

  function isDateOnlyStr(val) {
    return typeof val === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(val.trim());
  }

  function isTimestampStr(val) {
    return typeof val === 'string' && /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(val.trim());
  }

  function formatTimestampMs(ms, dateOnly = false) {
    const d = new Date(ms);
    const pad = n => String(n).padStart(2, '0');
    const y = d.getUTCFullYear();
    const mo = pad(d.getUTCMonth() + 1);
    const da = pad(d.getUTCDate());
    if (dateOnly) return `${y}-${mo}-${da}`;
    const h = pad(d.getUTCHours());
    const mi = pad(d.getUTCMinutes());
    const se = pad(d.getUTCSeconds());
    return `${y}-${mo}-${da} ${h}:${mi}:${se}`;
  }

  function parseIntervalMs(spec) {
    let totalMs = 0;
    const re = /(-?\d+(?:\.\d+)?)\s*(years?|yrs?|months?|mons?|weeks?|days?|hours?|hrs?|minutes?|mins?|seconds?|secs?)/gi;
    let m;
    while ((m = re.exec(String(spec))) !== null) {
      const n = Number(m[1]);
      const u = m[2].toLowerCase();
      if (u.startsWith('sec')) totalMs += n * 1000;
      else if (u.startsWith('min')) totalMs += n * 60000;
      else if (u.startsWith('hour') || u.startsWith('hr')) totalMs += n * 3600000;
      else if (u.startsWith('day')) totalMs += n * 86400000;
      else if (u.startsWith('week')) totalMs += n * 7 * 86400000;
      else if (u.startsWith('mon')) totalMs += n * 30 * 86400000;
      else if (u.startsWith('y')) totalMs += n * 365 * 86400000;
    }
    return { __intervalMs: totalMs };
  }

  function toCharFormat(val, fmt) {
    if (val === null || val === undefined) return null;
    const ms = parseDateMs(val);
    if (ms === null) return String(val);
    const d = new Date(ms);
    const pad = n => String(n).padStart(2, '0');
    const YYYY = String(d.getUTCFullYear());
    const YY = YYYY.slice(-2);
    const MM = pad(d.getUTCMonth() + 1);
    const DD = pad(d.getUTCDate());
    const HH24 = pad(d.getUTCHours());
    const MI = pad(d.getUTCMinutes());
    const SS = pad(d.getUTCSeconds());
    const MON = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'][d.getUTCMonth()];

    return String(fmt)
      .replace(/YYYY/gi, YYYY)
      .replace(/YY/gi, YY)
      .replace(/HH24/gi, HH24)
      .replace(/HH12|HH/gi, HH24)
      .replace(/MI/gi, MI)
      .replace(/SS/gi, SS)
      .replace(/DD/gi, DD)
      .replace(/MON/gi, MON)
      .replace(/MM/gi, MM);
  }

  // ==========================================================================
  // PARSER UTILITIES (Token Stream)
  // ==========================================================================
  class TokenStream {
    constructor(tokens) {
      this.tokens = tokens;
      this.pos = 0;
    }
    peek(offset = 0) {
      return this.tokens[this.pos + offset] || null;
    }
    next() {
      return this.tokens[this.pos++] || null;
    }
    eof() {
      return this.pos >= this.tokens.length;
    }
    isWord(upper, offset = 0) {
      const t = this.peek(offset);
      return t && t.type === 'WORD' && t.upper === upper;
    }
    isPunct(p, offset = 0) {
      const t = this.peek(offset);
      return t && t.type === p;
    }
    isOp(op, offset = 0) {
      const t = this.peek(offset);
      return t && t.type === 'OP' && t.value === op;
    }
    matchWord(upper) {
      if (this.isWord(upper)) { this.pos++; return true; }
      return false;
    }
    matchPunct(p) {
      if (this.isPunct(p)) { this.pos++; return true; }
      return false;
    }
    matchOp(op) {
      if (this.isOp(op)) { this.pos++; return true; }
      return false;
    }
    expectWord(upper) {
      if (!this.matchWord(upper)) {
        const t = this.peek();
        throw new Error(`Kutilgan kalit so'z '${upper}', topilgan: '${t ? t.raw : 'EOF'}'`);
      }
    }
    sliceUntilParensZero(stopWords) {
      const start = this.pos;
      let depth = 0;
      while (!this.eof()) {
        const t = this.peek();
        if (t.type === '(') depth++;
        else if (t.type === ')') {
          if (depth === 0) break;
          depth--;
        } else if (depth === 0 && t.type === ';') {
          break;
        } else if (depth === 0 && t.type === 'WORD' && stopWords.includes(t.upper)) {
          break;
        }
        this.pos++;
      }
      return this.tokens.slice(start, this.pos);
    }
  }

  // Split tokens at depth 0 on commas
  function splitTokensByComma(tokens) {
    const parts = [];
    let depth = 0;
    let cur = [];
    for (const t of tokens) {
      if (t.type === '(') depth++;
      else if (t.type === ')') depth--;
      if (depth === 0 && t.type === ',') {
        parts.push(cur);
        cur = [];
      } else {
        cur.push(t);
      }
    }
    if (cur.length > 0) parts.push(cur);
    return parts;
  }

  // ==========================================================================
  // SQL EXPRESSION PARSER & EVALUATOR (AST)
  // ==========================================================================
  const EXPR_STOP_WORDS = [
    'FROM', 'WHERE', 'GROUP', 'HAVING', 'ORDER', 'LIMIT', 'OFFSET',
    'UNION', 'INTERSECT', 'EXCEPT', 'ON', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'CROSS', 'FULL', 'OUTER',
    'WHEN', 'THEN', 'ELSE', 'END', 'AS', 'OVER', 'ROWS', 'RANGE', 'GROUPS'
  ];

  function parseExpression(stream) {
    return parseOr(stream);
  }

  function parseOr(stream) {
    let left = parseAnd(stream);
    while (stream.matchWord('OR')) {
      const right = parseAnd(stream);
      left = { kind: 'OR', left, right };
    }
    return left;
  }

  function parseAnd(stream) {
    let left = parseNot(stream);
    while (stream.matchWord('AND')) {
      const right = parseNot(stream);
      left = { kind: 'AND', left, right };
    }
    return left;
  }

  function parseNot(stream) {
    if (stream.matchWord('NOT')) {
      return { kind: 'NOT', expr: parseNot(stream) };
    }
    return parseComparison(stream);
  }

  function parseComparison(stream) {
    let left = parseConcat(stream);

    // IS [NOT] NULL / IS [NOT] DISTINCT FROM
    if (stream.matchWord('IS')) {
      const isNot = stream.matchWord('NOT');
      if (stream.matchWord('NULL')) {
        return { kind: 'IS_NULL', expr: left, negate: isNot };
      }
      if (stream.matchWord('DISTINCT')) {
        stream.expectWord('FROM');
        const right = parseConcat(stream);
        return { kind: 'IS_DISTINCT_FROM', left, right, negate: isNot };
      }
      if (stream.matchWord('TRUE') || stream.matchWord('FALSE')) {
        const bVal = stream.tokens[stream.pos - 1].upper === 'TRUE';
        return { kind: 'IS_BOOL', expr: left, target: bVal, negate: isNot };
      }
      throw new Error("IS dan keyin NULL yoki DISTINCT FROM kutilgan edi");
    }

    // [NOT] IN / BETWEEN / LIKE / ILIKE
    let negate = false;
    if (stream.isWord('NOT') && (stream.isWord('IN', 1) || stream.isWord('BETWEEN', 1) || stream.isWord('LIKE', 1) || stream.isWord('ILIKE', 1))) {
      stream.next();
      negate = true;
    }

    if (stream.matchWord('IN')) {
      stream.matchPunct('(');
      if (stream.isWord('SELECT') || stream.isWord('WITH')) {
        const subq = parseQuery(stream);
        stream.matchPunct(')');
        return { kind: 'IN_SUBQUERY', left, subq, negate };
      }
      const list = [];
      if (!stream.isPunct(')')) {
        do {
          list.push(parseExpression(stream));
        } while (stream.matchPunct(','));
      }
      stream.matchPunct(')');
      return { kind: 'IN_LIST', left, list, negate };
    }

    if (stream.matchWord('BETWEEN')) {
      const low = parseConcat(stream);
      stream.expectWord('AND');
      const high = parseConcat(stream);
      return { kind: 'BETWEEN', expr: left, low, high, negate };
    }

    if (stream.matchWord('LIKE') || stream.matchWord('ILIKE')) {
      const caseInsensitive = stream.tokens[stream.pos - 1].upper === 'ILIKE';
      const pattern = parseConcat(stream);
      let esc = null;
      if (stream.matchWord('ESCAPE')) {
        esc = parseConcat(stream);
      }
      return { kind: 'LIKE', expr: left, pattern, caseInsensitive, esc, negate };
    }

    const opTok = stream.peek();
    if (opTok && opTok.type === 'OP' && ['=', '<>', '!=', '<', '<=', '>', '>='].includes(opTok.value)) {
      stream.next();
      // Support = ANY(...) / ALL(...)
      if (stream.isWord('ANY') || stream.isWord('SOME') || stream.isWord('ALL')) {
        const quant = stream.next().upper;
        stream.matchPunct('(');
        const subq = parseQuery(stream);
        stream.matchPunct(')');
        return { kind: 'QUANT_SUBQUERY', op: opTok.value, quant, left, subq };
      }
      const right = parseConcat(stream);
      return { kind: 'CMP', op: opTok.value === '!=' ? '<>' : opTok.value, left, right };
    }

    return left;
  }

  function parseConcat(stream) {
    let left = parseAddSub(stream);
    while (stream.matchOp('||')) {
      const right = parseAddSub(stream);
      left = { kind: 'BINOP', op: '||', left, right };
    }
    return left;
  }

  function parseAddSub(stream) {
    let left = parseMulDiv(stream);
    while (stream.isOp('+') || stream.isOp('-')) {
      const op = stream.next().value;
      const right = parseMulDiv(stream);
      left = { kind: 'BINOP', op, left, right };
    }
    return left;
  }

  function parseMulDiv(stream) {
    let left = parseCast(stream);
    while (stream.isOp('*') || stream.isOp('/') || stream.isOp('%')) {
      const op = stream.next().value;
      const right = parseCast(stream);
      left = { kind: 'BINOP', op, left, right };
    }
    return left;
  }

  function parseCast(stream) {
    let expr = parseUnary(stream);
    while (stream.matchOp('::')) {
      const typeName = stream.next().upper;
      if (stream.isPunct('(')) {
        let d = 1; stream.next();
        while (!stream.eof() && d > 0) {
          const t = stream.next();
          if (t.type === '(') d++;
          else if (t.type === ')') d--;
        }
      }
      expr = { kind: 'CAST', expr, targetType: typeName };
    }
    return expr;
  }

  function parseUnary(stream) {
    if (stream.matchOp('-')) {
      return { kind: 'UNARY_MINUS', expr: parseUnary(stream) };
    }
    if (stream.matchOp('+')) {
      return parseUnary(stream);
    }
    return parsePrimary(stream);
  }

  function parsePrimary(stream) {
    const t = stream.peek();
    if (!t) throw new Error('Ifoda kutilmaganda tugadi');

    // Star *
    if (t.type === 'OP' && t.value === '*') {
      stream.next();
      return { kind: 'STAR' };
    }

    // Parenthesized expression or subquery
    if (t.type === '(') {
      stream.next();
      if (stream.isWord('SELECT') || stream.isWord('WITH')) {
        const subq = parseQuery(stream);
        stream.matchPunct(')');
        return { kind: 'SCALAR_SUBQUERY', subq };
      }
      const inner = parseExpression(stream);
      stream.matchPunct(')');
      return inner;
    }

    // Literals
    if (t.type === 'NUMBER') {
      stream.next();
      return { kind: 'LITERAL', value: t.value };
    }
    if (t.type === 'STRING') {
      stream.next();
      return { kind: 'LITERAL', value: t.value };
    }

    // Quoted identifier
    if (t.type === 'IDENT') {
      stream.next();
      if (stream.matchPunct('.')) {
        const nextTok = stream.next();
        if (nextTok.type === 'OP' && nextTok.value === '*') {
          return { kind: 'TABLE_STAR', table: t.value };
        }
        return { kind: 'COL', table: t.value, name: nextTok.value };
      }
      return { kind: 'COL', table: null, name: t.value };
    }

    // Keywords & functions & column identifiers
    if (t.type === 'WORD') {
      const up = t.upper;

      if (up === 'NULL') { stream.next(); return { kind: 'LITERAL', value: null }; }
      if (up === 'TRUE') { stream.next(); return { kind: 'LITERAL', value: true }; }
      if (up === 'FALSE') { stream.next(); return { kind: 'LITERAL', value: false }; }

      // DATE 'YYYY-MM-DD' / TIMESTAMP '...' / INTERVAL '...'
      if ((up === 'DATE' || up === 'TIMESTAMP' || up === 'INTERVAL') && stream.peek(1)?.type === 'STRING') {
        stream.next();
        const lit = stream.next().value;
        if (up === 'INTERVAL') return { kind: 'LITERAL', value: parseIntervalMs(lit), isInterval: true };
        return { kind: 'LITERAL', value: lit, isDateLiteral: true };
      }

      // EXISTS (SELECT ...)
      if (up === 'EXISTS' && stream.isPunct('(', 1)) {
        stream.next();
        stream.next();
        const subq = parseQuery(stream);
        stream.matchPunct(')');
        return { kind: 'EXISTS', subq };
      }

      // CASE ... END
      if (up === 'CASE') {
        stream.next();
        let baseExpr = null;
        if (!stream.isWord('WHEN')) {
          baseExpr = parseExpression(stream);
        }
        const branches = [];
        while (stream.matchWord('WHEN')) {
          const cond = parseExpression(stream);
          stream.expectWord('THEN');
          const res = parseExpression(stream);
          branches.push({ cond, res });
        }
        let elseExpr = null;
        if (stream.matchWord('ELSE')) {
          elseExpr = parseExpression(stream);
        }
        stream.expectWord('END');
        return { kind: 'CASE', baseExpr, branches, elseExpr };
      }

      // CAST(expr AS type)
      if (up === 'CAST' && stream.isPunct('(', 1)) {
        stream.next();
        stream.next();
        const inner = parseExpression(stream);
        stream.expectWord('AS');
        const typeTok = stream.next();
        if (stream.isPunct('(')) {
          let d = 1; stream.next();
          while (!stream.eof() && d > 0) {
            const x = stream.next();
            if (x.type === '(') d++;
            else if (x.type === ')') d--;
          }
        }
        stream.matchPunct(')');
        return { kind: 'CAST', expr: inner, targetType: typeTok.upper };
      }

      // EXTRACT(field FROM expr)
      if (up === 'EXTRACT' && stream.isPunct('(', 1)) {
        stream.next();
        stream.next();
        const field = stream.next().upper;
        stream.expectWord('FROM');
        const inner = parseExpression(stream);
        stream.matchPunct(')');
        return { kind: 'EXTRACT', field, expr: inner };
      }

      // SUBSTRING(expr FROM start [FOR len]) SQL standard syntax support
      if ((up === 'SUBSTRING' || up === 'SUBSTR') && stream.isPunct('(', 1)) {
        // Peek ahead to check for FROM keyword at parens depth 1
        let hasFrom = false;
        let d = 1, k = 2;
        while (stream.peek(k) && d > 0) {
          const tk = stream.peek(k);
          if (tk.type === '(') d++;
          else if (tk.type === ')') d--;
          else if (d === 1 && tk.type === 'WORD' && tk.upper === 'FROM') { hasFrom = true; break; }
          k++;
        }
        if (hasFrom) {
          stream.next(); stream.next();
          const strExpr = parseExpression(stream);
          stream.expectWord('FROM');
          const startExpr = parseExpression(stream);
          const args = [strExpr, startExpr];
          if (stream.matchWord('FOR')) {
            args.push(parseExpression(stream));
          }
          stream.matchPunct(')');
          return { kind: 'FUNC', name: 'SUBSTRING', args };
        }
      }

      // Function call: fname(...)
      if (stream.isPunct('(', 1)) {
        const fname = stream.next().upper;
        stream.next(); // consume '('
        let distinct = false;
        if (stream.matchWord('DISTINCT')) distinct = true;

        const args = [];
        let orderBy = null;
        if (!stream.isPunct(')')) {
          if (stream.isOp('*')) {
            stream.next();
            args.push({ kind: 'STAR' });
          } else {
            do {
              args.push(parseExpression(stream));
              if (stream.isWord('ORDER') && stream.isWord('BY', 1)) {
                stream.next(); stream.next();
                orderBy = parseOrderByList(stream);
                break;
              }
            } while (stream.matchPunct(','));
          }
        }
        stream.matchPunct(')');

        // Optional PostgreSQL FILTER (WHERE <predicate>)
        let filterCond = null;
        if (stream.matchWord('FILTER')) {
          stream.matchPunct('(');
          stream.expectWord('WHERE');
          filterCond = parseExpression(stream);
          stream.matchPunct(')');
        }

        // Check for OVER (...) -> Window function!
        let over = null;
        if (stream.matchWord('OVER')) {
          stream.matchPunct('(');
          let partitionBy = [];
          let winOrderBy = [];
          let frame = null;

          if (stream.matchWord('PARTITION')) {
            stream.expectWord('BY');
            do {
              partitionBy.push(parseExpression(stream));
            } while (stream.matchPunct(','));
          }
          if (stream.matchWord('ORDER')) {
            stream.expectWord('BY');
            winOrderBy = parseOrderByList(stream);
          }
          if (stream.isWord('ROWS') || stream.isWord('RANGE')) {
            const mode = stream.next().upper;
            const frameTokens = [];
            while (!stream.eof() && !stream.isPunct(')')) {
              const ft = stream.next();
              frameTokens.push(ft.upper || String(ft.value));
            }
            frame = { mode, spec: frameTokens.join(' ') };
          }
          stream.matchPunct(')');
          over = { partitionBy, orderBy: winOrderBy, frame };
        }

        if (over) {
          return { kind: 'WIN_FUNC', name: fname, distinct, args, over, filter: filterCond };
        }
        if (['COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'STRING_AGG'].includes(fname)) {
          return { kind: 'AGG_FUNC', name: fname, distinct, args, orderBy, filter: filterCond };
        }
        return { kind: 'FUNC', name: fname, args };
      }

      // Column reference: table.col or col or table.*
      stream.next();
      if (stream.matchPunct('.')) {
        const nextTok = stream.next();
        if (nextTok.type === 'OP' && nextTok.value === '*') {
          return { kind: 'TABLE_STAR', table: t.value };
        }
        return { kind: 'COL', table: t.value, name: nextTok.value };
      }
      return { kind: 'COL', table: null, name: t.value };
    }

    throw new Error(`Kutilmagan token: '${t.raw}'`);
  }

  function parseOrderByList(stream) {
    const items = [];
    do {
      const expr = parseExpression(stream);
      let desc = false;
      if (stream.matchWord('DESC')) desc = true;
      else stream.matchWord('ASC');
      let nulls = null;
      if (stream.matchWord('NULLS')) {
        if (stream.matchWord('FIRST')) nulls = 'FIRST';
        else if (stream.matchWord('LAST')) nulls = 'LAST';
      }
      items.push({ expr, desc, nulls });
    } while (stream.matchPunct(','));
    return items;
  }

  // ==========================================================================
  // QUERY PARSER (WITH, UNION/INTERSECT/EXCEPT, SELECT, JOIN, GROUP, WINDOW...)
  // ==========================================================================
  function parseQuery(stream) {
    let ctes = [];
    if (stream.matchWord('WITH')) {
      const isRec = stream.matchWord('RECURSIVE');
      do {
        const cteName = stream.next().value.toLowerCase();
        let colNames = null;
        if (stream.matchPunct('(')) {
          colNames = [];
          do {
            colNames.push(stream.next().value.toLowerCase());
          } while (stream.matchPunct(','));
          stream.matchPunct(')');
        }
        stream.expectWord('AS');
        stream.matchPunct('(');
        const cteQuery = parseSetOps(stream);
        stream.matchPunct(')');
        ctes.push({ name: cteName, colNames, recursive: isRec, query: cteQuery });
      } while (stream.matchPunct(','));
    }
    const body = parseSetOps(stream);
    if (ctes.length > 0) body.ctes = ctes;
    return body;
  }

  function parseSetOps(stream) {
    let left = parseIntersect(stream);
    while (stream.isWord('UNION') || stream.isWord('EXCEPT')) {
      const op = stream.next().upper;
      const all = stream.matchWord('ALL');
      if (op === 'UNION' && !all) stream.matchWord('DISTINCT');
      const right = parseIntersect(stream);
      left = { kind: 'SET_OP', op, all, left, right };
    }
    // Lift unparenthesized ORDER BY / LIMIT / OFFSET from trailing branch to SET_OP
    if (left.kind === 'SET_OP') {
      let tail = left.right;
      while (tail && tail.kind === 'SET_OP' && !tail._parenthesized) tail = tail.right;
      if (tail && !tail._parenthesized) {
        if (tail.orderBy) { left.orderBy = tail.orderBy; tail.orderBy = null; }
        if (tail.limit) { left.limit = tail.limit; tail.limit = null; }
        if (tail.offset) { left.offset = tail.offset; tail.offset = null; }
      }
      if (stream.isWord('ORDER') && stream.isWord('BY', 1)) {
        stream.next(); stream.next();
        left.orderBy = parseOrderByList(stream);
      }
      if (stream.matchWord('LIMIT')) {
        left.limit = parseExpression(stream);
      }
      if (stream.matchWord('OFFSET')) {
        left.offset = parseExpression(stream);
      }
    }
    return left;
  }

  function parseIntersect(stream) {
    let left = parseSelectStmt(stream);
    while (stream.matchWord('INTERSECT')) {
      const all = stream.matchWord('ALL');
      const right = parseSelectStmt(stream);
      left = { kind: 'SET_OP', op: 'INTERSECT', all, left, right };
    }
    if (left.kind === 'SET_OP') {
      let tail = left.right;
      if (tail && !tail._parenthesized) {
        if (tail.orderBy) { left.orderBy = tail.orderBy; tail.orderBy = null; }
        if (tail.limit) { left.limit = tail.limit; tail.limit = null; }
        if (tail.offset) { left.offset = tail.offset; tail.offset = null; }
      }
    }
    return left;
  }

  function parseSelectStmt(stream) {
    if (stream.isPunct('(')) {
      stream.next();
      const inner = parseSetOps(stream);
      stream.matchPunct(')');
      inner._parenthesized = true;
      return inner;
    }

    stream.expectWord('SELECT');
    const distinct = stream.matchWord('DISTINCT');

    // Parse SELECT items
    const selectItems = [];
    do {
      const expr = parseExpression(stream);
      let alias = null;
      if (stream.matchWord('AS')) {
        alias = stream.next().value;
      } else {
        const nxt = stream.peek();
        if (nxt && (nxt.type === 'IDENT' || (nxt.type === 'WORD' && !EXPR_STOP_WORDS.includes(nxt.upper)))) {
          alias = stream.next().value;
        }
      }
      selectItems.push({ expr, alias });
    } while (stream.matchPunct(','));

    // FROM
    let from = null;
    const joins = [];
    if (stream.matchWord('FROM')) {
      from = parseTableSource(stream);
      while (true) {
        let joinType = null;
        if (stream.matchWord('INNER')) { stream.expectWord('JOIN'); joinType = 'INNER'; }
        else if (stream.matchWord('LEFT')) { stream.matchWord('OUTER'); stream.expectWord('JOIN'); joinType = 'LEFT'; }
        else if (stream.matchWord('RIGHT')) { stream.matchWord('OUTER'); stream.expectWord('JOIN'); joinType = 'RIGHT'; }
        else if (stream.matchWord('CROSS')) { stream.expectWord('JOIN'); joinType = 'CROSS'; }
        else if (stream.matchWord('JOIN')) { joinType = 'INNER'; }

        if (!joinType) {
          if (stream.matchPunct(',')) {
            joinType = 'CROSS';
          } else {
            break;
          }
        }
        const rightSource = parseTableSource(stream);
        let onExpr = null;
        if (joinType !== 'CROSS' && stream.matchWord('ON')) {
          onExpr = parseExpression(stream);
        }
        joins.push({ joinType, source: rightSource, onExpr });
      }
    }

    let where = null;
    if (stream.matchWord('WHERE')) {
      where = parseExpression(stream);
    }

    let groupBy = null;
    if (stream.isWord('GROUP') && stream.isWord('BY', 1)) {
      stream.next(); stream.next();
      groupBy = [];
      do {
        groupBy.push(parseExpression(stream));
      } while (stream.matchPunct(','));
    }

    let having = null;
    if (stream.matchWord('HAVING')) {
      having = parseExpression(stream);
    }

    let orderBy = null;
    if (stream.isWord('ORDER') && stream.isWord('BY', 1)) {
      stream.next(); stream.next();
      orderBy = parseOrderByList(stream);
    }

    let limit = null;
    if (stream.matchWord('LIMIT')) {
      limit = parseExpression(stream);
    }

    let offset = null;
    if (stream.matchWord('OFFSET')) {
      offset = parseExpression(stream);
    }

    return {
      kind: 'SELECT',
      distinct,
      selectItems,
      from,
      joins,
      where,
      groupBy,
      having,
      orderBy,
      limit,
      offset
    };
  }

  function parseTableSource(stream) {
    let source;
    if (stream.isPunct('(')) {
      stream.next();
      const subq = parseQuery(stream);
      stream.matchPunct(')');
      source = { kind: 'SUBQUERY', subq };
    } else {
      const tTok = stream.next();
      source = { kind: 'TABLE', name: tTok.value.toLowerCase() };
    }

    let alias = null;
    if (stream.matchWord('AS')) {
      alias = stream.next().value.toLowerCase();
    } else {
      const nxt = stream.peek();
      if (nxt && (nxt.type === 'IDENT' || (nxt.type === 'WORD' && !['WHERE','JOIN','INNER','LEFT','RIGHT','CROSS','ON','GROUP','HAVING','ORDER','LIMIT','OFFSET','UNION','INTERSECT','EXCEPT'].includes(nxt.upper)))) {
        alias = stream.next().value.toLowerCase();
      }
    }
    source.alias = alias || (source.kind === 'TABLE' ? source.name : '_sub');
    return source;
  }

  // ==========================================================================
  // EXPRESSION EVALUATION
  // ==========================================================================
  function containsAggOrWindow(node) {
    if (!node || typeof node !== 'object') return { agg: false, win: false };
    let agg = node.kind === 'AGG_FUNC';
    let win = node.kind === 'WIN_FUNC';
    if (node.kind === 'SCALAR_SUBQUERY' || node.kind === 'IN_SUBQUERY' || node.kind === 'EXISTS' || node.kind === 'QUANT_SUBQUERY') {
      return { agg: false, win: false };
    }
    for (const k of Object.keys(node)) {
      const v = node[k];
      if (Array.isArray(v)) {
        for (const item of v) {
          const r = containsAggOrWindow(item);
          agg = agg || r.agg;
          win = win || r.win;
        }
      } else if (v && typeof v === 'object') {
        const r = containsAggOrWindow(v);
        agg = agg || r.agg;
        win = win || r.win;
      }
    }
    return { agg, win };
  }

  function resolveCol(rowEnv, table, colName) {
    const c = colName.toLowerCase();
    if (table) {
      const t = table.toLowerCase();
      if (rowEnv.__tables && rowEnv.__tables[t]) {
        const tblObj = rowEnv.__tables[t];
        if (Object.prototype.hasOwnProperty.call(tblObj, c)) return tblObj[c];
      }
      const qKey = `${t}.${c}`;
      if (rowEnv.__qualified && Object.prototype.hasOwnProperty.call(rowEnv.__qualified, qKey)) {
        return rowEnv.__qualified[qKey];
      }
      if (rowEnv.__outer) {
        if (rowEnv.__outer.__onOuterAccess) rowEnv.__outer.__onOuterAccess();
        return resolveCol(rowEnv.__outer, table, colName);
      }
      return undefined;
    }
    if (rowEnv.__flat && Object.prototype.hasOwnProperty.call(rowEnv.__flat, c)) {
      return rowEnv.__flat[c];
    }
    if (rowEnv.__outer) {
      if (rowEnv.__outer.__onOuterAccess) rowEnv.__outer.__onOuterAccess();
      return resolveCol(rowEnv.__outer, table, colName);
    }
    return undefined;
  }

  function evalExpr(node, rowEnv, ctx) {
    if (!node) return null;

    switch (node.kind) {
      case 'LITERAL':
        return node.value;

      case 'COL': {
        const val = resolveCol(rowEnv, node.table, node.name);
        if (val === undefined) {
          throw new Error(`Ustun topilmadi: '${node.table ? node.table + '.' : ''}${node.name}'`);
        }
        return val;
      }

      case 'STAR':
        return '*';

      case 'UNARY_MINUS': {
        const v = evalExpr(node.expr, rowEnv, ctx);
        if (v === null) return null;
        if (v && typeof v === 'object' && v.__intervalMs !== undefined) {
          return { __intervalMs: -v.__intervalMs };
        }
        return -Number(v);
      }

      case 'CAST': {
        const v = evalExpr(node.expr, rowEnv, ctx);
        if (v === null) return null;
        const t = node.targetType;
        if (t === 'INT' || t === 'INTEGER' || t === 'BIGINT') return Math.trunc(Number(v));
        if (t === 'NUMERIC' || t === 'DECIMAL' || t === 'FLOAT' || t === 'REAL' || t === 'DOUBLE') return Number(v);
        if (t === 'TEXT' || t === 'VARCHAR' || t === 'CHAR') return String(v);
        if (t === 'DATE') return String(v).slice(0, 10);
        return v;
      }

      case 'BINOP': {
        const l = evalExpr(node.left, rowEnv, ctx);
        const r = evalExpr(node.right, rowEnv, ctx);
        if (l === null || r === null) return null;

        if (node.op === '||') {
          return String(l) + String(r);
        }

        // Date / Timestamp / Interval arithmetic
        const lIsInterval = l && typeof l === 'object' && l.__intervalMs !== undefined;
        const rIsInterval = r && typeof r === 'object' && r.__intervalMs !== undefined;
        const lIsDate = typeof l === 'string' && parseDateMs(l) !== null;
        const rIsDate = typeof r === 'string' && parseDateMs(r) !== null;

        if (node.op === '-' && lIsDate && rIsDate) {
          const msDiff = parseDateMs(l) - parseDateMs(r);
          if (isDateOnlyStr(l) && isDateOnlyStr(r)) {
            return Math.round(msDiff / 86400000);
          }
          return { __intervalMs: msDiff };
        }
        if ((node.op === '-' || node.op === '+') && lIsDate && rIsInterval) {
          const sign = node.op === '+' ? 1 : -1;
          const newMs = parseDateMs(l) + sign * r.__intervalMs;
          return formatTimestampMs(newMs, isDateOnlyStr(l) && Math.abs(r.__intervalMs) % 86400000 === 0);
        }
        if (node.op === '/' && lIsInterval) {
          return l.__intervalMs / Number(r);
        }

        const ln = Number(l), rn = Number(r);
        if (node.op === '+') return ln + rn;
        if (node.op === '-') return ln - rn;
        if (node.op === '*') return ln * rn;
        if (node.op === '/') return rn === 0 ? null : ln / rn;
        if (node.op === '%') return rn === 0 ? null : ln % rn;
        return null;
      }

      case 'EXTRACT': {
        const v = evalExpr(node.expr, rowEnv, ctx);
        if (v === null) return null;
        return evalExtractField(node.field, v);
      }

      case 'FUNC': {
        const fn = node.name;
        const args = node.args.map(a => evalExpr(a, rowEnv, ctx));

        if (fn === 'DATE_PART') {
          if (args[0] === null || args[1] === null) return null;
          return evalExtractField(String(args[0]).toUpperCase(), args[1]);
        }
        if (fn === 'DATE_TRUNC') {
          if (args[0] === null || args[1] === null) return null;
          const unit = String(args[0]).trim().toLowerCase();
          const ms = parseDateMs(args[1]);
          if (ms === null) return null;
          const d = new Date(ms);
          const y = d.getUTCFullYear();
          const m = d.getUTCMonth();
          const day = d.getUTCDate();
          const hr = d.getUTCHours();
          const mi = d.getUTCMinutes();
          if (unit === 'year' || unit === 'years') return formatTimestampMs(Date.UTC(y, 0, 1, 0, 0, 0), isDateOnlyStr(args[1]));
          if (unit === 'quarter' || unit === 'quarters') return formatTimestampMs(Date.UTC(y, Math.floor(m / 3) * 3, 1, 0, 0, 0), isDateOnlyStr(args[1]));
          if (unit === 'month' || unit === 'months') return formatTimestampMs(Date.UTC(y, m, 1, 0, 0, 0), isDateOnlyStr(args[1]));
          if (unit === 'day' || unit === 'days') return formatTimestampMs(Date.UTC(y, m, day, 0, 0, 0), isDateOnlyStr(args[1]));
          if (unit === 'hour' || unit === 'hours') return formatTimestampMs(Date.UTC(y, m, day, hr, 0, 0), false);
          if (unit === 'minute' || unit === 'minutes') return formatTimestampMs(Date.UTC(y, m, day, hr, mi, 0), false);
          if (unit === 'week' || unit === 'weeks') {
            const dow = (d.getUTCDay() + 6) % 7; // Monday start
            return formatTimestampMs(Date.UTC(y, m, day - dow, 0, 0, 0), isDateOnlyStr(args[1]));
          }
          return formatTimestampMs(ms, isDateOnlyStr(args[1]));
        }

        if (fn === 'COALESCE') {
          for (const a of args) if (a !== null && a !== undefined) return a;
          return null;
        }
        if (fn === 'NULLIF') {
          return args[0] === args[1] ? null : args[0];
        }
        if (fn === 'CONCAT') {
          return args.map(a => a === null || a === undefined ? '' : String(a)).join('');
        }
        if (fn === 'UPPER') return args[0] === null ? null : String(args[0]).toUpperCase();
        if (fn === 'LOWER') return args[0] === null ? null : String(args[0]).toLowerCase();
        if (fn === 'INITCAP') {
          if (args[0] === null) return null;
          return String(args[0]).toLowerCase().replace(/(^|[^a-z0-9])([a-z])/g, (_, p, c) => p + c.toUpperCase());
        }
        if (fn === 'LENGTH' || fn === 'CHAR_LENGTH') return args[0] === null ? null : String(args[0]).length;
        if (fn === 'TRIM' || fn === 'BTRIM') return args[0] === null ? null : String(args[0]).trim();
        if (fn === 'LTRIM') return args[0] === null ? null : String(args[0]).replace(/^\s+/, '');
        if (fn === 'RTRIM') return args[0] === null ? null : String(args[0]).replace(/\s+$/, '');
        if (fn === 'LPAD') {
          if (args[0] === null) return null;
          return String(args[0]).padStart(Number(args[1]), args.length > 2 ? String(args[2]) : ' ');
        }
        if (fn === 'RPAD') {
          if (args[0] === null) return null;
          return String(args[0]).padEnd(Number(args[1]), args.length > 2 ? String(args[2]) : ' ');
        }
        if (fn === 'SPLIT_PART') {
          if (args[0] === null) return null;
          const parts = String(args[0]).split(String(args[1]));
          const idx = Number(args[2]) - 1;
          return idx >= 0 && idx < parts.length ? parts[idx] : '';
        }
        if (fn === 'LEFT') return args[0] === null ? null : String(args[0]).slice(0, Number(args[1]));
        if (fn === 'RIGHT') {
          if (args[0] === null) return null;
          const n = Number(args[1]);
          return n <= 0 ? '' : String(args[0]).slice(-n);
        }
        if (fn === 'SUBSTRING' || fn === 'SUBSTR') {
          if (args[0] === null) return null;
          const s = String(args[0]);
          const start = Math.max(1, Number(args[1])) - 1;
          if (args.length >= 3) return s.slice(start, start + Number(args[2]));
          return s.slice(start);
        }
        if (fn === 'REPLACE') {
          if (args[0] === null) return null;
          return String(args[0]).split(String(args[1])).join(String(args[2]));
        }
        if (fn === 'ROUND') {
          if (args[0] === null) return null;
          const dec = args.length > 1 ? Number(args[1]) : 0;
          const factor = Math.pow(10, dec);
          return Math.round((Number(args[0]) + Number.EPSILON) * factor) / factor;
        }
        if (fn === 'ABS') return args[0] === null ? null : Math.abs(Number(args[0]));
        if (fn === 'FLOOR') return args[0] === null ? null : Math.floor(Number(args[0]));
        if (fn === 'CEIL' || fn === 'CEILING') return args[0] === null ? null : Math.ceil(Number(args[0]));
        if (fn === 'TRUNC') {
          if (args[0] === null) return null;
          const dec = args.length > 1 ? Number(args[1]) : 0;
          const f = Math.pow(10, dec);
          return Math.trunc(Number(args[0]) * f) / f;
        }
        if (fn === 'GREATEST') {
          const valid = args.filter(a => a !== null && a !== undefined);
          return valid.length ? valid.reduce((a, b) => compareValues(a, b) > 0 ? a : b) : null;
        }
        if (fn === 'LEAST') {
          const valid = args.filter(a => a !== null && a !== undefined);
          return valid.length ? valid.reduce((a, b) => compareValues(a, b) < 0 ? a : b) : null;
        }
        if (fn === 'MOD') return args[0] === null || args[1] === null ? null : Number(args[0]) % Number(args[1]);
        if (fn === 'TO_CHAR') return toCharFormat(args[0], args[1]);
        throw new Error(`Noma'lum funksiya: ${fn}()`);
      }

      case 'CASE': {
        if (node.baseExpr) {
          const bv = evalExpr(node.baseExpr, rowEnv, ctx);
          for (const br of node.branches) {
            const cv = evalExpr(br.cond, rowEnv, ctx);
            if (bv === cv) return evalExpr(br.res, rowEnv, ctx);
          }
        } else {
          for (const br of node.branches) {
            const c = evalExpr(br.cond, rowEnv, ctx);
            if (c === true) return evalExpr(br.res, rowEnv, ctx);
          }
        }
        return node.elseExpr ? evalExpr(node.elseExpr, rowEnv, ctx) : null;
      }

      case 'AND': {
        const l = evalExpr(node.left, rowEnv, ctx);
        const r = evalExpr(node.right, rowEnv, ctx);
        if (l === false || r === false) return false;
        if (l === true && r === true) return true;
        return null;
      }

      case 'OR': {
        const l = evalExpr(node.left, rowEnv, ctx);
        const r = evalExpr(node.right, rowEnv, ctx);
        if (l === true || r === true) return true;
        if (l === false && r === false) return false;
        return null;
      }

      case 'NOT': {
        const v = evalExpr(node.expr, rowEnv, ctx);
        if (v === null) return null;
        return !v;
      }

      case 'IS_NULL': {
        const v = evalExpr(node.expr, rowEnv, ctx);
        const res = v === null || v === undefined;
        return node.negate ? !res : res;
      }

      case 'IS_BOOL': {
        const v = evalExpr(node.expr, rowEnv, ctx);
        const res = v === node.target;
        return node.negate ? !res : res;
      }

      case 'IS_DISTINCT_FROM': {
        const l = evalExpr(node.left, rowEnv, ctx);
        const r = evalExpr(node.right, rowEnv, ctx);
        const eq = (l === null && r === null) || (l !== null && r !== null && compareValues(l, r) === 0);
        return node.negate ? eq : !eq;
      }

      case 'CMP': {
        const l = evalExpr(node.left, rowEnv, ctx);
        const r = evalExpr(node.right, rowEnv, ctx);
        if (l === null || r === null) return null;
        const c = compareValues(l, r);
        if (node.op === '=') return c === 0;
        if (node.op === '<>') return c !== 0;
        if (node.op === '<') return c < 0;
        if (node.op === '<=') return c <= 0;
        if (node.op === '>') return c > 0;
        if (node.op === '>=') return c >= 0;
        return null;
      }

      case 'BETWEEN': {
        const v = evalExpr(node.expr, rowEnv, ctx);
        const lo = evalExpr(node.low, rowEnv, ctx);
        const hi = evalExpr(node.high, rowEnv, ctx);
        if (v === null || lo === null || hi === null) return null;
        const ok = compareValues(v, lo) >= 0 && compareValues(v, hi) <= 0;
        return node.negate ? !ok : ok;
      }

      case 'LIKE': {
        const v = evalExpr(node.expr, rowEnv, ctx);
        const p = evalExpr(node.pattern, rowEnv, ctx);
        if (v === null || p === null) return null;
        const regexStr = '^' + String(p)
          .replace(/[.+^${}()|[\]\\]/g, '\\$&')
          .replace(/%/g, '[\\s\\S]*')
          .replace(/_/g, '.') + '$';
        const reg = new RegExp(regexStr, node.caseInsensitive ? 'i' : '');
        const match = reg.test(String(v));
        return node.negate ? !match : match;
      }

      case 'IN_LIST': {
        const v = evalExpr(node.left, rowEnv, ctx);
        if (v === null) return null;
        let hasNull = false;
        for (const item of node.list) {
          const iv = evalExpr(item, rowEnv, ctx);
          if (iv === null) { hasNull = true; continue; }
          if (compareValues(v, iv) === 0) return !node.negate;
        }
        if (hasNull && node.negate) return null;
        return !!node.negate;
      }

      case 'SCALAR_SUBQUERY': {
        const res = executeSubqueryCached(node.subq, ctx, rowEnv);
        if (res.rows.length === 0) return null;
        const firstCol = res.columns[0];
        return res.rows[0][firstCol] !== undefined ? res.rows[0][firstCol] : Object.values(res.rows[0])[0];
      }

      case 'IN_SUBQUERY': {
        const v = evalExpr(node.left, rowEnv, ctx);
        if (v === null) return null;
        const res = executeSubqueryCached(node.subq, ctx, rowEnv);
        const col = res.columns[0];
        let hasNull = false;
        for (const r of res.rows) {
          const rv = r[col];
          if (rv === null) { hasNull = true; continue; }
          if (compareValues(v, rv) === 0) return !node.negate;
        }
        if (hasNull && node.negate) return null;
        return !!node.negate;
      }

      case 'EXISTS': {
        const res = executeSubqueryCached(node.subq, ctx, rowEnv);
        return res.rows.length > 0;
      }

      case 'QUANT_SUBQUERY': {
        const v = evalExpr(node.left, rowEnv, ctx);
        if (v === null) return null;
        const res = executeSubqueryCached(node.subq, ctx, rowEnv);
        const col = res.columns[0];
        const vals = res.rows.map(r => r[col]);
        const check = (rv) => {
          if (rv === null) return null;
          const c = compareValues(v, rv);
          if (node.op === '=') return c === 0;
          if (node.op === '<>' || node.op === '!=') return c !== 0;
          if (node.op === '<') return c < 0;
          if (node.op === '<=') return c <= 0;
          if (node.op === '>') return c > 0;
          if (node.op === '>=') return c >= 0;
          return false;
        };
        if (node.quant === 'ALL') {
          return vals.every(x => check(x) === true);
        }
        return vals.some(x => check(x) === true);
      }

      case 'AGG_FUNC': {
        // Check if precomputed in grouped row
        if (rowEnv.__aggCache && rowEnv.__aggCache.has(node)) {
          return rowEnv.__aggCache.get(node);
        }
        // Compute over __groupRows
        return computeAggregate(node, rowEnv.__groupRows || [rowEnv], ctx);
      }

      case 'WIN_FUNC': {
        if (rowEnv.__winCache && rowEnv.__winCache.has(node)) {
          return rowEnv.__winCache.get(node);
        }
        return null;
      }

      default:
        throw new Error(`Qo'llab-quvvatlanmagan AST tuguni: ${node.kind}`);
    }
  }

  function evalExtractField(field, v) {
    if (v && typeof v === 'object' && v.__intervalMs !== undefined) {
      if (field === 'EPOCH') return v.__intervalMs / 1000;
      if (field === 'DAY' || field === 'DAYS') return Math.trunc(v.__intervalMs / 86400000);
      if (field === 'HOUR' || field === 'HOURS') return Math.trunc((v.__intervalMs % 86400000) / 3600000);
      if (field === 'MINUTE' || field === 'MINUTES') return Math.trunc((v.__intervalMs % 3600000) / 60000);
      return v.__intervalMs / 1000;
    }
    const ms = parseDateMs(v);
    if (ms === null) return null;
    const d = new Date(ms);
    if (field === 'YEAR') return d.getUTCFullYear();
    if (field === 'QUARTER') return Math.floor(d.getUTCMonth() / 3) + 1;
    if (field === 'MONTH') return d.getUTCMonth() + 1;
    if (field === 'DAY') return d.getUTCDate();
    if (field === 'DOW') return d.getUTCDay();
    if (field === 'ISODOW') return d.getUTCDay() === 0 ? 7 : d.getUTCDay();
    if (field === 'HOUR') return d.getUTCHours();
    if (field === 'MINUTE') return d.getUTCMinutes();
    if (field === 'SECOND') return d.getUTCSeconds();
    if (field === 'EPOCH') return ms / 1000;
    return null;
  }

  function compareValues(a, b) {
    if (a === b) return 0;
    if (a === null || a === undefined) return -1;
    if (b === null || b === undefined) return 1;

    if (typeof a === 'object' && a.__intervalMs !== undefined && typeof b === 'object' && b.__intervalMs !== undefined) {
      return a.__intervalMs - b.__intervalMs;
    }
    if (typeof a === 'number' && typeof b === 'number') {
      return a - b;
    }
    if (typeof a === 'boolean' && typeof b === 'boolean') {
      return (a ? 1 : 0) - (b ? 1 : 0);
    }
    // Date vs Date/Timestamp comparison
    if (isDateOnlyStr(a) || isTimestampStr(a)) {
      if (isDateOnlyStr(b) || isTimestampStr(b)) {
        return parseDateMs(a) - parseDateMs(b);
      }
    }
    const sa = String(a), sb = String(b);
    return sa < sb ? -1 : (sa > sb ? 1 : 0);
  }

  function computeAggregate(aggNode, rawRows, ctx) {
    const fn = aggNode.name;
    const gRows = aggNode.filter
      ? rawRows.filter(r => evalExpr(aggNode.filter, r, ctx) === true)
      : rawRows;
    if (fn === 'COUNT') {
      if (aggNode.args[0]?.kind === 'STAR') return gRows.length;
      const vals = gRows.map(r => evalExpr(aggNode.args[0], r, ctx)).filter(v => v !== null && v !== undefined);
      if (aggNode.distinct) {
        return new Set(vals.map(v => JSON.stringify(v))).size;
      }
      return vals.length;
    }

    if (fn === 'STRING_AGG') {
      let pairs = gRows.map(r => {
        const val = evalExpr(aggNode.args[0], r, ctx);
        return { val, r };
      }).filter(p => p.val !== null && p.val !== undefined);
      if (pairs.length === 0) return null;
      if (aggNode.distinct) {
        const seen = new Set();
        pairs = pairs.filter(p => {
          const k = String(p.val);
          if (seen.has(k)) return false;
          seen.add(k);
          return true;
        });
      }
      if (aggNode.orderBy && aggNode.orderBy.length > 0) {
        pairs.sort((p1, p2) => compareByOrderList(p1.r, p2.r, aggNode.orderBy, ctx));
      }
      const sep = String(evalExpr(aggNode.args[1], gRows[0], ctx));
      return pairs.map(p => String(p.val)).join(sep);
    }

    const vals = gRows.map(r => evalExpr(aggNode.args[0], r, ctx)).filter(v => v !== null && v !== undefined);
    if (vals.length === 0) return null;

    if (fn === 'SUM') {
      const sum = vals.reduce((acc, v) => acc + Number(v), 0);
      return Math.round(sum * 1e6) / 1e6;
    }
    if (fn === 'AVG') {
      const sum = vals.reduce((acc, v) => acc + Number(v), 0);
      return sum / vals.length;
    }
    if (fn === 'MIN') {
      let best = vals[0];
      for (const v of vals) if (compareValues(v, best) < 0) best = v;
      return best;
    }
    if (fn === 'MAX') {
      let best = vals[0];
      for (const v of vals) if (compareValues(v, best) > 0) best = v;
      return best;
    }
    return null;
  }

  function evalOrderItem(expr, env, ctx) {
    if (expr && expr.kind === 'LITERAL' && typeof expr.value === 'number' && Number.isInteger(expr.value) && env.__orderedVals) {
      const idx = expr.value - 1;
      if (idx >= 0 && idx < env.__orderedVals.length) {
        return env.__orderedVals[idx];
      }
    }
    return evalExpr(expr, env, ctx);
  }

  function compareByOrderList(envA, envB, orderBy, ctx) {
    for (const item of orderBy) {
      const va = evalOrderItem(item.expr, envA, ctx);
      const vb = evalOrderItem(item.expr, envB, ctx);
      const aNull = va === null || va === undefined;
      const bNull = vb === null || vb === undefined;
      if (aNull && bNull) continue;
      if (aNull) {
        if (item.nulls === 'FIRST') return -1;
        if (item.nulls === 'LAST') return 1;
        return item.desc ? -1 : 1; // PostgreSQL default: NULLS LAST for ASC, NULLS FIRST for DESC
      }
      if (bNull) {
        if (item.nulls === 'FIRST') return 1;
        if (item.nulls === 'LAST') return -1;
        return item.desc ? 1 : -1;
      }
      const cmp = compareValues(va, vb);
      if (cmp !== 0) return item.desc ? -cmp : cmp;
    }
    return 0;
  }

  // ==========================================================================
  // WINDOW FUNCTIONS EVALUATOR
  // ==========================================================================
  function collectWinNodes(node, set) {
    if (!node || typeof node !== 'object') return;
    if (node.kind === 'SCALAR_SUBQUERY' || node.kind === 'IN_SUBQUERY' || node.kind === 'EXISTS') return;
    if (node.kind === 'WIN_FUNC') set.add(node);
    for (const k of Object.keys(node)) {
      const v = node[k];
      if (Array.isArray(v)) v.forEach(x => collectWinNodes(x, set));
      else if (v && typeof v === 'object') collectWinNodes(v, set);
    }
  }

  function computeRowsFrameSlice(items, i, n, spec) {
    if (!spec) return items.slice(0, i + 1);
    const s = String(spec).toUpperCase().trim();
    const resolveBound = (b) => {
      if (b === 'UNBOUNDED PRECEDING') return 0;
      if (b === 'UNBOUNDED FOLLOWING') return n - 1;
      if (b === 'CURRENT ROW') return i;
      const mPrec = b.match(/^(\d+)\s+PRECEDING$/);
      if (mPrec) return i - parseInt(mPrec[1], 10);
      const mFoll = b.match(/^(\d+)\s+FOLLOWING$/);
      if (mFoll) return i + parseInt(mFoll[1], 10);
      return i;
    };
    let startIdx = 0;
    let endIdx = i;
    const bet = s.match(/^BETWEEN\s+(.+?)\s+AND\s+(.+)$/);
    if (bet) {
      startIdx = resolveBound(bet[1].trim());
      endIdx = resolveBound(bet[2].trim());
    } else {
      startIdx = resolveBound(s);
      endIdx = i;
    }
    const clampedStart = Math.max(0, startIdx);
    const clampedEnd = Math.min(n - 1, endIdx);
    if (clampedEnd < clampedStart) return [];
    return items.slice(clampedStart, clampedEnd + 1);
  }

  function evaluateWindowFunctions(envs, selectItems, orderBy, ctx) {
    const winNodes = new Set();
    selectItems.forEach(si => collectWinNodes(si.expr, winNodes));
    if (orderBy) orderBy.forEach(ob => collectWinNodes(ob.expr, winNodes));
    if (winNodes.size === 0) return;

    envs.forEach(e => { e.__winCache = new Map(); });

    for (const wNode of winNodes) {
      const { partitionBy, orderBy: wOrder, frame } = wNode.over;
      const groups = new Map();

      envs.forEach((env, idx) => {
        const pKey = partitionBy.length === 0
          ? '__ALL__'
          : JSON.stringify(partitionBy.map(pe => evalExpr(pe, env, ctx)));
        if (!groups.has(pKey)) groups.set(pKey, []);
        groups.get(pKey).push({ env, origIdx: idx });
      });

      for (const [, items] of groups.entries()) {
        if (wOrder && wOrder.length > 0) {
          items.sort((a, b) => compareByOrderList(a.env, b.env, wOrder, ctx));
        }
        const n = items.length;
        const fn = wNode.name;

        for (let i = 0; i < n; i++) {
          const cur = items[i].env;
          let val = null;

          if (fn === 'ROW_NUMBER') {
            val = i + 1;
          } else if (fn === 'RANK') {
            if (i === 0) val = 1;
            else {
              const prev = items[i - 1].env;
              const isTie = wOrder.length > 0 && compareByOrderList(cur, prev, wOrder, ctx) === 0;
              val = isTie ? prev.__winCache.get(wNode) : i + 1;
            }
          } else if (fn === 'DENSE_RANK') {
            if (i === 0) val = 1;
            else {
              const prev = items[i - 1].env;
              const isTie = wOrder.length > 0 && compareByOrderList(cur, prev, wOrder, ctx) === 0;
              val = isTie ? prev.__winCache.get(wNode) : prev.__winCache.get(wNode) + 1;
            }
          } else if (fn === 'NTILE') {
            const k = Math.max(1, Number(evalExpr(wNode.args[0], cur, ctx)) || 1);
            const q = Math.floor(n / k);
            const r = n % k;
            const split = r * (q + 1);
            val = i < split ? Math.floor(i / (q + 1)) + 1 : r + Math.floor((i - split) / Math.max(1, q)) + 1;
          } else if (fn === 'PERCENT_RANK') {
            let rnk = i + 1;
            if (i > 0 && wOrder.length > 0) {
              let k = i;
              while (k > 0 && compareByOrderList(items[k].env, items[k - 1].env, wOrder, ctx) === 0) k--;
              rnk = k + 1;
            }
            val = n <= 1 ? 0 : (rnk - 1) / (n - 1);
          } else if (fn === 'CUME_DIST') {
            let endPeer = i;
            if (wOrder.length > 0) {
              while (endPeer + 1 < n && compareByOrderList(items[endPeer + 1].env, cur, wOrder, ctx) === 0) endPeer++;
            } else {
              endPeer = n - 1;
            }
            val = n === 0 ? 0 : (endPeer + 1) / n;
          } else if (fn === 'LEAD' || fn === 'LAG') {
            const offset = wNode.args.length >= 2 ? Number(evalExpr(wNode.args[1], cur, ctx)) : 1;
            const defVal = wNode.args.length >= 3 ? evalExpr(wNode.args[2], cur, ctx) : null;
            const targetIdx = fn === 'LEAD' ? i + offset : i - offset;
            val = (targetIdx >= 0 && targetIdx < n)
              ? evalExpr(wNode.args[0], items[targetIdx].env, ctx)
              : defVal;
          } else if (fn === 'FIRST_VALUE') {
            val = evalExpr(wNode.args[0], items[0].env, ctx);
          } else if (fn === 'LAST_VALUE') {
            let lastIdx = i;
            if (frame && frame.spec && /UNBOUNDED\s+FOLLOWING/i.test(frame.spec)) {
              lastIdx = n - 1;
            } else if (!frame || frame.mode !== 'ROWS') {
              while (lastIdx + 1 < n && wOrder.length > 0 && compareByOrderList(items[lastIdx + 1].env, cur, wOrder, ctx) === 0) {
                lastIdx++;
              }
            }
            val = evalExpr(wNode.args[0], items[lastIdx].env, ctx);
          } else if (['COUNT', 'SUM', 'AVG', 'MIN', 'MAX'].includes(fn)) {
            let slice;
            if (!wOrder || wOrder.length === 0) {
              if (frame && frame.mode === 'ROWS') {
                slice = computeRowsFrameSlice(items, i, n, frame.spec).map(x => x.env);
              } else {
                slice = items.map(x => x.env);
              }
            } else if (frame && frame.mode === 'ROWS') {
              slice = computeRowsFrameSlice(items, i, n, frame.spec).map(x => x.env);
            } else if (frame && frame.spec && /CURRENT\s+ROW\s+AND\s+UNBOUNDED\s+FOLLOWING/i.test(frame.spec)) {
              slice = items.slice(i, n).map(x => x.env);
            } else if (frame && frame.spec && /BETWEEN\s+UNBOUNDED\s+PRECEDING\s+AND\s+UNBOUNDED\s+FOLLOWING/i.test(frame.spec)) {
              slice = items.map(x => x.env);
            } else {
              // Default RANGE: include all peers tied on ORDER BY
              let endIdx = i;
              while (endIdx + 1 < n && compareByOrderList(items[endIdx + 1].env, cur, wOrder, ctx) === 0) {
                endIdx++;
              }
              slice = items.slice(0, endIdx + 1).map(x => x.env);
            }
            val = computeAggregate({ name: fn, args: wNode.args, distinct: wNode.distinct }, slice, ctx);
          }
          cur.__winCache.set(wNode, val);
        }
      }
    }
  }

  // ==========================================================================
  // QUERY EXECUTOR
  // ==========================================================================
  function makeRowEnv(alias, rowObj, outerEnv = null) {
    const flat = {};
    const qualified = {};
    const tables = {};
    tables[alias] = {};
    for (const [k, v] of Object.entries(rowObj)) {
      const lk = k.toLowerCase();
      flat[lk] = v;
      qualified[`${alias}.${lk}`] = v;
      tables[alias][lk] = v;
    }
    return { __flat: flat, __qualified: qualified, __tables: tables, __outer: outerEnv };
  }

  function mergeEnvs(leftEnv, rightAlias, rightObj, outerEnv) {
    const flat = Object.assign({}, leftEnv.__flat);
    const qualified = Object.assign({}, leftEnv.__qualified);
    const tables = Object.assign({}, leftEnv.__tables);
    tables[rightAlias] = {};
    if (rightObj) {
      for (const [k, v] of Object.entries(rightObj)) {
        const lk = k.toLowerCase();
        if (!Object.prototype.hasOwnProperty.call(flat, lk)) flat[lk] = v;
        qualified[`${rightAlias}.${lk}`] = v;
        tables[rightAlias][lk] = v;
      }
    }
    return { __flat: flat, __qualified: qualified, __tables: tables, __outer: outerEnv };
  }

  function loadTableSource(src, ctx, outerEnv) {
    if (src.kind === 'SUBQUERY') {
      const res = executeQueryNode(src.subq, ctx, outerEnv);
      return { columns: res.columns, rows: res.rows, alias: src.alias };
    }
    const name = src.name;
    if (ctx.ctes[name]) {
      return { columns: ctx.ctes[name].columns, rows: ctx.ctes[name].rows, alias: src.alias };
    }
    const db = getDb();
    if (!db || !Array.isArray(db[name])) {
      throw new Error(`Jadval bazada topilmadi: '${name}'`);
    }
    const rows = db[name];
    const columns = rows.length > 0 ? Object.keys(rows[0]) : [];
    return { columns, rows, alias: src.alias };
  }

  function inferColumnName(expr, idx) {
    if (expr.kind === 'COL') return expr.name.toLowerCase();
    if (expr.kind === 'AGG_FUNC' || expr.kind === 'WIN_FUNC') return expr.name.toLowerCase();
    if (expr.kind === 'FUNC') return expr.name.toLowerCase();
    return `col_${idx + 1}`;
  }

  function executeSubqueryCached(subq, ctx, rowEnv) {
    if (ctx && ctx.uncorrCache && ctx.uncorrCache.has(subq)) {
      return ctx.uncorrCache.get(subq);
    }
    let usedOuter = false;
    const trackedOuter = rowEnv ? Object.assign({}, rowEnv, {
      __onOuterAccess: () => { usedOuter = true; }
    }) : null;
    const res = executeQueryNode(subq, ctx, trackedOuter);
    if (!usedOuter && ctx && ctx.uncorrCache) {
      ctx.uncorrCache.set(subq, res);
    }
    return res;
  }

  function executeQueryNode(node, ctx, outerEnv = null) {
    const localCtx = {
      ctes: Object.assign({}, ctx.ctes),
      uncorrCache: ctx.uncorrCache || new Map()
    };

    if (node.ctes && node.ctes.length > 0) {
      for (const cte of node.ctes) {
        if (cte.recursive && cte.query && cte.query.kind === 'SET_OP' && cte.query.op === 'UNION') {
          const anchorRes = executeQueryNode(cte.query.left, localCtx, outerEnv);
          const cols = cte.colNames && cte.colNames.length === anchorRes.columns.length ? cte.colNames : anchorRes.columns;
          const remapRows = (rows, srcCols) => rows.map(r => {
            const o = {};
            cols.forEach((c, idx) => { o[c] = r[srcCols[idx]]; });
            return o;
          });
          let allRows = remapRows(anchorRes.rows, anchorRes.columns);
          let workingRows = allRows.slice();
          const rowKey = r => JSON.stringify(cols.map(c => r[c]));
          const seen = new Set(cte.query.all ? [] : allRows.map(rowKey));
          let depth = 0;
          while (workingRows.length > 0 && depth < 100) {
            depth++;
            localCtx.ctes[cte.name] = { columns: cols, rows: workingRows };
            const stepRes = executeQueryNode(cte.query.right, localCtx, outerEnv);
            const stepMapped = remapRows(stepRes.rows, stepRes.columns);
            const nextWorking = [];
            for (const r of stepMapped) {
              if (cte.query.all) {
                allRows.push(r);
                nextWorking.push(r);
              } else {
                const k = rowKey(r);
                if (!seen.has(k)) {
                  seen.add(k);
                  allRows.push(r);
                  nextWorking.push(r);
                }
              }
            }
            workingRows = nextWorking;
          }
          localCtx.ctes[cte.name] = { columns: cols, rows: allRows };
        } else {
          const cteRes = executeQueryNode(cte.query, localCtx, outerEnv);
          if (cte.colNames && cte.colNames.length === cteRes.columns.length) {
            const cols = cte.colNames;
            const mapped = cteRes.rows.map(r => {
              const o = {};
              cols.forEach((c, idx) => { o[c] = r[cteRes.columns[idx]]; });
              return o;
            });
            localCtx.ctes[cte.name] = { columns: cols, rows: mapped };
          } else {
            localCtx.ctes[cte.name] = cteRes;
          }
        }
      }
    }

    if (node.kind === 'SET_OP') {
      const leftRes = executeQueryNode(node.left, localCtx, outerEnv);
      const rightRes = executeQueryNode(node.right, localCtx, outerEnv);
      const cols = leftRes.columns;
      const rightCols = rightRes.columns;

      const normalizeRow = (r, rCols) => {
        const out = {};
        cols.forEach((c, idx) => {
          out[c] = r[rCols[idx]];
        });
        return out;
      };
      const rowKey = r => JSON.stringify(cols.map(c => r[c]));

      const lRows = leftRes.rows;
      const rRows = rightRes.rows.map(r => normalizeRow(r, rightCols));
      let combined = [];

      if (node.op === 'UNION') {
        if (node.all) {
          combined = [...lRows, ...rRows];
        } else {
          const seen = new Set();
          for (const r of [...lRows, ...rRows]) {
            const k = rowKey(r);
            if (!seen.has(k)) { seen.add(k); combined.push(r); }
          }
        }
      } else if (node.op === 'INTERSECT') {
        const rSet = new Set(rRows.map(rowKey));
        const seen = new Set();
        for (const r of lRows) {
          const k = rowKey(r);
          if (rSet.has(k) && (node.all || !seen.has(k))) {
            seen.add(k);
            combined.push(r);
          }
        }
      } else if (node.op === 'EXCEPT') {
        const rSet = new Set(rRows.map(rowKey));
        const seen = new Set();
        for (const r of lRows) {
          const k = rowKey(r);
          if (!rSet.has(k) && (node.all || !seen.has(k))) {
            seen.add(k);
            combined.push(r);
          }
        }
      }

      if (node.orderBy && node.orderBy.length > 0) {
        const envs = combined.map(r => {
          const e = makeRowEnv('_set', r, outerEnv);
          e.__orderedVals = cols.map(c => r[c]);
          return e;
        });
        envs.sort((a, b) => compareByOrderList(a, b, node.orderBy, localCtx));
        combined = envs.map(e => {
          const out = {};
          cols.forEach(c => { out[c] = e.__flat[c.toLowerCase()]; });
          return out;
        });
      }
      if (node.offset) {
        const off = Number(evalExpr(node.offset, { __flat: {}, __qualified: {}, __tables: {}, __outer: outerEnv }, localCtx));
        combined = combined.slice(off);
      }
      if (node.limit) {
        const lim = Number(evalExpr(node.limit, { __flat: {}, __qualified: {}, __tables: {}, __outer: outerEnv }, localCtx));
        combined = combined.slice(0, lim);
      }

      return { success: true, columns: cols, rows: combined, ordered: !!(node.orderBy && node.orderBy.length > 0) };
    }

    // Standard SELECT statement
    let envs = [];
    let allColsFromSources = [];

    if (!node.from) {
      envs = [{ __flat: {}, __qualified: {}, __tables: {}, __outer: outerEnv }];
    } else {
      const base = loadTableSource(node.from, localCtx, outerEnv);
      allColsFromSources.push(...base.columns);
      envs = base.rows.map(r => makeRowEnv(base.alias, r, outerEnv));

      for (const j of node.joins) {
        const right = loadTableSource(j.source, localCtx, outerEnv);
        right.columns.forEach(c => {
          if (!allColsFromSources.includes(c)) allColsFromSources.push(c);
        });
        const nullRight = {};
        right.columns.forEach(c => { nullRight[c] = null; });

        const nextEnvs = [];
        if (j.joinType === 'CROSS') {
          for (const le of envs) {
            for (const rr of right.rows) {
              nextEnvs.push(mergeEnvs(le, right.alias, rr, outerEnv));
            }
          }
        } else if (j.joinType === 'INNER') {
          for (const le of envs) {
            for (const rr of right.rows) {
              const cand = mergeEnvs(le, right.alias, rr, outerEnv);
              if (!j.onExpr || evalExpr(j.onExpr, cand, localCtx) === true) {
                nextEnvs.push(cand);
              }
            }
          }
        } else if (j.joinType === 'LEFT') {
          for (const le of envs) {
            let matched = false;
            for (const rr of right.rows) {
              const cand = mergeEnvs(le, right.alias, rr, outerEnv);
              if (!j.onExpr || evalExpr(j.onExpr, cand, localCtx) === true) {
                nextEnvs.push(cand);
                matched = true;
              }
            }
            if (!matched) {
              nextEnvs.push(mergeEnvs(le, right.alias, nullRight, outerEnv));
            }
          }
        } else if (j.joinType === 'RIGHT') {
          const nullLeftFlat = {};
          Object.keys(envs[0]?.__flat || {}).forEach(k => { nullLeftFlat[k] = null; });
          for (const rr of right.rows) {
            let matched = false;
            for (const le of envs) {
              const cand = mergeEnvs(le, right.alias, rr, outerEnv);
              if (!j.onExpr || evalExpr(j.onExpr, cand, localCtx) === true) {
                nextEnvs.push(cand);
                matched = true;
              }
            }
            if (!matched) {
              nextEnvs.push(mergeEnvs({ __flat: nullLeftFlat, __qualified: {}, __tables: {} }, right.alias, rr, outerEnv));
            }
          }
        }
        envs = nextEnvs;
      }
    }

    // WHERE filter
    if (node.where) {
      envs = envs.filter(e => evalExpr(node.where, e, localCtx) === true);
    }

    // Detect Aggregation
    let hasAgg = false;
    node.selectItems.forEach(si => {
      if (containsAggOrWindow(si.expr).agg) hasAgg = true;
    });
    if (node.having && containsAggOrWindow(node.having).agg) hasAgg = true;

    if (node.groupBy || hasAgg) {
      // Map SELECT aliases so GROUP BY <alias> and GROUP BY <position> work in PostgreSQL style
      const selectAliasExprs = new Map();
      node.selectItems.forEach(si => {
        if (si.alias && si.expr && si.expr.kind !== 'STAR' && si.expr.kind !== 'TABLE_STAR') {
          selectAliasExprs.set(si.alias.toLowerCase(), si.expr);
        }
      });
      const resolvedGroupBy = (node.groupBy || []).map(ge => {
        if (ge.kind === 'LITERAL' && typeof ge.value === 'number' && Number.isInteger(ge.value)) {
          const pos = ge.value - 1;
          if (pos >= 0 && pos < node.selectItems.length) {
            const si = node.selectItems[pos];
            if (si.expr && si.expr.kind !== 'STAR' && si.expr.kind !== 'TABLE_STAR') return si.expr;
          }
        }
        if (ge.kind === 'COL' && !ge.table) {
          const key = ge.name.toLowerCase();
          const hasBaseCol = envs.length > 0 && envs[0].__flat && Object.prototype.hasOwnProperty.call(envs[0].__flat, key);
          if (!hasBaseCol && selectAliasExprs.has(key)) {
            return selectAliasExprs.get(key);
          }
        }
        return ge;
      });

      const groups = new Map();
      if (!node.groupBy || node.groupBy.length === 0) {
        groups.set('__ALL__', envs);
      } else {
        for (const e of envs) {
          const gVals = resolvedGroupBy.map(ge => evalExpr(ge, e, localCtx));
          const key = JSON.stringify(gVals);
          if (!groups.has(key)) groups.set(key, []);
          groups.get(key).push(e);
        }
      }

      const groupedEnvs = [];
      for (const [, gRows] of groups.entries()) {
        const rep = gRows.length > 0
          ? {
              __flat: Object.assign({}, gRows[0].__flat),
              __qualified: Object.assign({}, gRows[0].__qualified),
              __tables: Object.assign({}, gRows[0].__tables),
              __outer: outerEnv,
              __groupRows: gRows
            }
          : { __flat: {}, __qualified: {}, __tables: {}, __outer: outerEnv, __groupRows: [] };

        if (node.having) {
          // Expose SELECT aliases (like COUNT(*) AS cnt) inside HAVING if they don't shadow base columns
          for (const si of node.selectItems) {
            if (!si.alias || !si.expr || si.expr.kind === 'STAR' || si.expr.kind === 'TABLE_STAR') continue;
            const aKey = si.alias.toLowerCase();
            if (Object.prototype.hasOwnProperty.call(rep.__flat, aKey)) continue;
            try {
              if (!containsAggOrWindow(si.expr).win) {
                rep.__flat[aKey] = evalExpr(si.expr, rep, localCtx);
              }
            } catch (_) { /* ignore if alias depends on unavailable context */ }
          }
          if (evalExpr(node.having, rep, localCtx) !== true) continue;
        }
        groupedEnvs.push(rep);
      }
      envs = groupedEnvs;
    }

    // Precompute SELECT aliases so ORDER BY can reference aliases!
    // First evaluate Window Functions if any
    evaluateWindowFunctions(envs, node.selectItems, node.orderBy, localCtx);

    // Build output columns & projected rows
    let columns = [];
    const projectedPairs = envs.map(env => {
      const rowOut = {};
      const rowWithAliases = {
        __flat: Object.assign({}, env.__flat),
        __qualified: Object.assign({}, env.__qualified),
        __tables: Object.assign({}, env.__tables),
        __outer: env.__outer,
        __groupRows: env.__groupRows,
        __winCache: env.__winCache
      };

      const curCols = [];
      const curVals = [];
      node.selectItems.forEach((si, idx) => {
        if (si.expr.kind === 'STAR') {
          for (const c of allColsFromSources) {
            const v = env.__flat[c.toLowerCase()] ?? null;
            curCols.push(c);
            curVals.push(v);
            rowOut[c] = v;
          }
        } else if (si.expr.kind === 'TABLE_STAR') {
          const tblCols = env.__tables[si.expr.table.toLowerCase()] || {};
          for (const [c, v] of Object.entries(tblCols)) {
            curCols.push(c);
            curVals.push(v);
            rowOut[c] = v;
          }
        } else {
          const colName = si.alias ? si.alias : inferColumnName(si.expr, idx);
          const val = evalExpr(si.expr, env, localCtx);
          curCols.push(colName);
          curVals.push(val);
          rowOut[colName] = val;
          // Expose alias for ORDER BY
          rowWithAliases.__flat[colName.toLowerCase()] = val;
        }
      });

      rowWithAliases.__orderedVals = curVals;
      if (columns.length === 0) columns = curCols;
      return { rowOut, env: rowWithAliases };
    });

    if (columns.length === 0) {
      node.selectItems.forEach((si, idx) => {
        if (si.expr.kind === 'STAR') columns.push(...allColsFromSources);
        else columns.push(si.alias ? si.alias : inferColumnName(si.expr, idx));
      });
    }

    let orderedPairs = projectedPairs;
    if (node.orderBy && node.orderBy.length > 0) {
      orderedPairs = [...projectedPairs].sort((a, b) => compareByOrderList(a.env, b.env, node.orderBy, localCtx));
    }

    let resultRows = orderedPairs.map(p => p.rowOut);

    if (node.distinct) {
      const seen = new Set();
      resultRows = resultRows.filter(r => {
        const k = JSON.stringify(columns.map(c => r[c]));
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
    }

    if (node.offset) {
      const off = Number(evalExpr(node.offset, { __flat: {}, __qualified: {}, __tables: {}, __outer: outerEnv }, localCtx));
      resultRows = resultRows.slice(off);
    }
    if (node.limit) {
      const lim = Number(evalExpr(node.limit, { __flat: {}, __qualified: {}, __tables: {}, __outer: outerEnv }, localCtx));
      resultRows = resultRows.slice(0, lim);
    }

    return {
      success: true,
      columns,
      rows: resultRows,
      ordered: !!(node.orderBy && node.orderBy.length > 0)
    };
  }

  // ==========================================================================
  // DDL / OPTIMIZER / EXPLAIN ANALYZE SIMULATOR (Sector 10 & Mock Q10)
  // ==========================================================================
  function handleDDLOrExplain(rawSql) {
    const clean = rawSql.replace(/--.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '').trim().replace(/;+\s*$/, '');

    // CREATE [UNIQUE] INDEX [IF NOT EXISTS] name ON table (cols/expr) [INCLUDE (c1, c2)] [WHERE ...]
    const createHead = clean.match(/^CREATE\s+(UNIQUE\s+)?INDEX\s+(?:IF\s+NOT\s+EXISTS\s+)?([a-zA-Z0-9_]+)\s+ON\s+([a-zA-Z0-9_]+)\s*\(/i);
    if (createHead) {
      const isUnique = !!createHead[1];
      const idxName = createHead[2].toLowerCase();
      const tblName = createHead[3].toLowerCase();
      const startParen = clean.indexOf('(', createHead[0].length - 1);
      let depth = 0;
      let endParen = -1;
      for (let i = startParen; i < clean.length; i++) {
        if (clean[i] === '(') depth++;
        else if (clean[i] === ')') {
          depth--;
          if (depth === 0) { endParen = i; break; }
        }
      }
      if (endParen > startParen) {
        const innerCols = clean.slice(startParen + 1, endParen);
        const rest = clean.slice(endParen + 1).trim();
        const incMatch = rest.match(/^INCLUDE\s*\(([^)]+)\)(?:\s+([\s\S]+))?$/i);
        const includeCols = incMatch ? incMatch[1].split(',').map(c => c.trim().toLowerCase()) : null;
        const afterInc = incMatch ? (incMatch[2] || '').trim() : rest;
        const whereMatch = afterInc.match(/^WHERE\s+([\s\S]+)$/i);
        const whereClause = whereMatch ? whereMatch[1].trim() : null;
        if (!afterInc || whereClause) {
          const cols = innerCols.split(',').map(c => c.trim().replace(/\s+(ASC|DESC)\b/ig, '').replace(/\s+/g, ' ').toLowerCase());
          const db = getDb();
          if (!db || !db[tblName]) {
            return { success: false, error: `Jadval topilmadi: '${tblName}'` };
          }
          indexCatalog.set(idxName, { name: idxName, table: tblName, cols, includeCols, unique: isUnique, partialWhere: whereClause });
          return {
            success: true,
            isDdl: true,
            ddlType: 'CREATE_INDEX',
            indexSpec: { name: idxName, table: tblName, cols, includeCols, unique: isUnique, partialWhere: whereClause },
            columns: ['command', 'index_name', 'table_name', 'columns', 'type'],
            rows: [{
              command: 'CREATE INDEX',
              index_name: idxName,
              table_name: tblName,
              columns: `(${cols.join(', ')})` + (includeCols ? ` INCLUDE (${includeCols.join(', ')})` : ''),
              type: whereClause ? `PARTIAL B-TREE (WHERE ${whereClause})` : (includeCols ? 'COVERING B-TREE (INCLUDE)' : (isUnique ? 'UNIQUE B-TREE' : 'B-TREE'))
            }]
          };
        }
      }
    }

    // DROP INDEX
    const dropIdx = clean.match(/^DROP\s+INDEX\s+(?:IF\s+EXISTS\s+)?([a-zA-Z0-9_]+)$/i);
    if (dropIdx) {
      const idxName = dropIdx[1].toLowerCase();
      indexCatalog.delete(idxName);
      return {
        success: true,
        isDdl: true,
        ddlType: 'DROP_INDEX',
        columns: ['command', 'index_name'],
        rows: [{ command: 'DROP INDEX', index_name: idxName }]
      };
    }

    // ANALYZE table
    const analyzeMatch = clean.match(/^ANALYZE(?:\s+([a-zA-Z0-9_]+))?$/i);
    if (analyzeMatch) {
      const tbl = (analyzeMatch[1] || 'ALL').toLowerCase();
      analyzedTables.add(tbl);
      return {
        success: true,
        isDdl: true,
        ddlType: 'ANALYZE',
        targetTable: tbl,
        columns: ['command', 'table_name', 'status'],
        rows: [{ command: 'ANALYZE', table_name: tbl, status: 'Optimizer statistics updated' }]
      };
    }

    // EXPLAIN [(ANALYZE, BUFFERS)] SELECT ...
    const explainMatch = clean.match(/^EXPLAIN(?:\s*\(([^)]+)\)|\s+(ANALYZE))?\s+([\s\S]+)$/i);
    if (explainMatch) {
      const opts = (explainMatch[1] || explainMatch[2] || '').toUpperCase();
      const innerSql = explainMatch[3].trim();
      const innerRes = executeSql(innerSql);
      if (!innerRes.success) return innerRes;

      const planLines = simulateQueryPlan(innerSql, innerRes, opts.includes('ANALYZE'), opts.includes('BUFFERS'));
      return {
        success: true,
        isExplain: true,
        columns: ['QUERY PLAN'],
        rows: planLines.map(line => ({ 'QUERY PLAN': line })),
        innerRowCount: innerRes.rows.length
      };
    }

    return null;
  }

  function simulateQueryPlan(sql, innerRes, withAnalyze, withBuffers) {
    const db = getDb();
    const stats = db?.plannerTableStats || {};
    const lower = sql.toLowerCase();
    const totalFlights = stats.flight || 8900;

    // Check which indexes exist on the primary table
    let targetTable = 'flight';
    const fromMatch = lower.match(/\bfrom\s+([a-z0-9_]+)/);
    if (fromMatch) targetTable = fromMatch[1];

    const matchingIdx = [];
    for (const idx of indexCatalog.values()) {
      if (idx.table === targetTable) matchingIdx.push(idx);
    }

    // Detect low selectivity status='COMPLETED' anti-pattern
    const isCompletedOnly = /status\s*=\s*'completed'/i.test(sql) && !/scheduled_departure|aircraft_id|captain_id|registration/i.test(sql);
    const hasCompositeFlightIdx = matchingIdx.some(idx =>
      idx.cols[0] === 'aircraft_id' && idx.cols[1] === 'scheduled_departure'
    );
    const hasAnyUsefulIdx = matchingIdx.some(idx =>
      idx.cols.some(c => lower.includes(c) && c !== 'status')
    );

    const lines = [];
    if (isCompletedOnly) {
      lines.push(`Seq Scan on ${targetTable}  (cost=0.00..221.25 rows=8508 width=64)${withAnalyze ? ` (actual time=0.02..1.85 rows=8508 loops=1)` : ''}`);
      lines.push(`  Filter: ((status)::text = 'COMPLETED'::text)`);
      lines.push(`  Rows Removed by Filter: 392`);
      if (withBuffers) lines.push(`  Buffers: shared hit=110`);
      lines.push(`  Note: Planner ignored low-selectivity index (~96% rows matched); Seq Scan is cheaper.`);
    } else if (hasCompositeFlightIdx || (matchingIdx.length > 0 && hasAnyUsefulIdx)) {
      const chosen = matchingIdx.find(i => i.cols[0] === 'aircraft_id') || matchingIdx.find(i => i.cols.some(c => lower.includes(c) && c !== 'status'));
      const actRows = innerRes.rows.length;
      lines.push(`Sort  (cost=28.40..28.45 rows=${actRows} width=96)${withAnalyze ? ` (actual time=0.35..0.37 rows=${actRows} loops=1)` : ''}`);
      if (withBuffers) lines.push(`  Buffers: shared hit=80 read=3`);
      lines.push(`  ->  Bitmap Heap Scan on ${targetTable}  (cost=4.41..24.10 rows=${actRows} width=64)${withAnalyze ? ` (actual time=0.11..0.24 rows=${actRows} loops=1)` : ''}`);
      lines.push(`        Heap Blocks: exact=${Math.max(1, Math.ceil(actRows / 2))}`);
      if (withBuffers) lines.push(`        Buffers: shared hit=14 read=3`);
      lines.push(`        ->  Bitmap Index Scan on ${chosen.name}  (cost=0.00..4.40 rows=${actRows} width=0)${withAnalyze ? ` (actual time=0.06..0.06 rows=${actRows} loops=1)` : ''}`);
      lines.push(`              Index Cond: (${chosen.cols.join(', ')})`);
      if (withBuffers) lines.push(`              Buffers: shared hit=3 read=3`);
    } else {
      const totalRows = stats[targetTable] || (db?.[targetTable]?.length || 100);
      const actRows = innerRes.rows.length;
      lines.push(`Sort  (cost=185.10..185.15 rows=${actRows} width=96)${withAnalyze ? ` (actual time=1.42..1.45 rows=${actRows} loops=1)` : ''}`);
      if (withBuffers) lines.push(`  Buffers: shared hit=144`);
      lines.push(`  ->  Seq Scan on ${targetTable}  (cost=0.00..162.50 rows=${Math.max(actRows, 50)} width=64)${withAnalyze ? ` (actual time=0.04..1.18 rows=${actRows} loops=1)` : ''}`);
      lines.push(`        Rows Removed by Filter: ${Math.max(0, totalRows - actRows)}`);
      if (withBuffers) lines.push(`        Buffers: shared hit=110`);
    }
    if (withAnalyze) lines.push(`Execution Time: ${hasAnyUsefulIdx && !isCompletedOnly ? '0.452' : '2.184'} ms`);
    return lines;
  }

  // ==========================================================================
  // PUBLIC EXECUTION & GRADING API
  // ==========================================================================
  function executeSql(rawSql) {
    try {
      if (!rawSql || !rawSql.trim()) {
        return { success: false, error: "SQL so'rov bo'sh." };
      }

      // Support multiple semicolon-separated statements (e.g., CREATE INDEX ...; ANALYZE ...; EXPLAIN ...)
      const stmts = splitStatements(rawSql);
      if (stmts.length > 1) {
        let lastRes = null;
        for (const s of stmts) {
          lastRes = executeSingleStatement(s);
          if (!lastRes.success) return lastRes;
        }
        return lastRes;
      }
      return executeSingleStatement(stmts[0] || rawSql);
    } catch (err) {
      return { success: false, error: err.message || String(err) };
    }
  }

  function splitStatements(sql) {
    const out = [];
    let inStr = false;
    let start = 0;
    for (let i = 0; i < sql.length; i++) {
      if (sql[i] === "'" && sql[i - 1] !== "'") inStr = !inStr;
      if (!inStr && sql[i] === ';') {
        const part = sql.slice(start, i).trim();
        if (part) out.push(part);
        start = i + 1;
      }
    }
    const tail = sql.slice(start).trim();
    if (tail) out.push(tail);
    return out;
  }

  function executeSingleStatement(rawSql) {
    const ddlRes = handleDDLOrExplain(rawSql);
    if (ddlRes) return ddlRes;

    const tokens = tokenize(rawSql);
    if (tokens.length === 0) return { success: false, error: "SQL so'rov topilmadi." };

    const stream = new TokenStream(tokens);
    const ast = parseQuery(stream);
    const res = executeQueryNode(ast, { ctes: {} }, null);
    return res;
  }

  function normalizeCell(val) {
    if (val === null || val === undefined) return 'NULL';
    if (typeof val === 'number') {
      return String(Math.round(val * 1000) / 1000);
    }
    if (typeof val === 'boolean') return val ? 'TRUE' : 'FALSE';
    return String(val).trim();
  }

  function serializeRowValues(rowObj, columns) {
    return columns.map(c => normalizeCell(rowObj[c])).join(' | ');
  }

  function compareResults(userRes, expRes, question) {
    if (!userRes || !userRes.success) {
      return { match: false, message: userRes?.error || "So'rov bajarilishida xatolik yuz berdi." };
    }
    if (!expRes || !expRes.success) {
      return { match: false, message: "Kutilgan SQL natijasi hisoblanmadi." };
    }

    // DDL Index comparison (Sector 10)
    if (expRes.isDdl) {
      if (!userRes.isDdl || userRes.ddlType !== expRes.ddlType) {
        return { match: false, message: `Kutilgan buyruq turi: ${expRes.ddlType}. Siz boshqa buyruq yozdingiz.` };
      }
      if (expRes.ddlType === 'CREATE_INDEX') {
        const uSpec = userRes.indexSpec;
        const eSpec = expRes.indexSpec;
        if (uSpec.table !== eSpec.table) {
          return { match: false, message: `Indeks '${eSpec.table}' jadvalida yaratilishi kerak edi (siz '${uSpec.table}' ni ko'rsatdingiz).` };
        }
        if (uSpec.cols.join(',') !== eSpec.cols.join(',')) {
          return { match: false, message: `Indeks ustunlari ketma-ketligi mos kelmadi: kutilgan (${eSpec.cols.join(', ')}), yozilgan (${uSpec.cols.join(', ')}).` };
        }
        if (Boolean(eSpec.partialWhere) !== Boolean(uSpec.partialWhere)) {
          return { match: false, message: eSpec.partialWhere ? `Partial index WHERE sharti (${eSpec.partialWhere}) qo'shilishi kerak.` : "Bu indeks uchun WHERE sharti kerak emas." };
        }
        if (eSpec.includeCols && (!uSpec.includeCols || uSpec.includeCols.join(',') !== eSpec.includeCols.join(','))) {
          return { match: false, message: `INCLUDE ustunlari mos kelmadi: kutilgan INCLUDE (${eSpec.includeCols.join(', ')}).` };
        }
        if (eSpec.unique && !uSpec.unique) {
          return { match: false, message: "UNIQUE INDEX yaratilishi kerak edi." };
        }
      }
      return { match: true };
    }

    // EXPLAIN comparison
    if (expRes.isExplain) {
      if (!userRes.isExplain) {
        return { match: false, message: "Buyruq EXPLAIN (yoki EXPLAIN ANALYZE) bilan boshlanishi kerak." };
      }
      if (userRes.innerRowCount !== expRes.innerRowCount) {
        return { match: false, message: `EXPLAIN ichidagi SELECT qatorlar soni mos kelmadi (${userRes.innerRowCount} vs ${expRes.innerRowCount}).` };
      }
      return { match: true };
    }

    // Standard SELECT result comparison
    const uRows = userRes.rows || [];
    const eRows = expRes.rows || [];
    const uCols = userRes.columns || [];
    const eCols = expRes.columns || [];

    if (uRows.length !== eRows.length) {
      if (uRows.length === 0 && eRows.length > 0) {
        return { match: false, message: `So'rovingiz 0 ta qator qaytardi, lekin ${eRows.length} ta qator kutilgan edi. WHERE yoki JOIN shartlarini tekshiring.` };
      }
      return { match: false, message: `Qatorlar soni mos kelmadi: kutilgan ${eRows.length} ta, sizning natijangiz ${uRows.length} ta.` };
    }

    if (uCols.length !== eCols.length) {
      return { match: false, message: `Ustunlar soni mos kelmadi: kutilgan ${eCols.length} ta ([${eCols.join(', ')}]), sizda ${uCols.length} ta ([${uCols.join(', ')}]).` };
    }

    const uSer = uRows.map(r => serializeRowValues(r, uCols));
    const eSer = eRows.map(r => serializeRowValues(r, eCols));

    if (expRes.ordered) {
      for (let i = 0; i < eSer.length; i++) {
        if (uSer[i] !== eSer[i]) {
          // Check if rows themselves match when sorted (only ORDER BY differs)
          const uSorted = [...uSer].sort();
          const eSorted = [...eSer].sort();
          let setMatch = true;
          for (let j = 0; j < eSorted.length; j++) {
            if (uSorted[j] !== eSorted[j]) { setMatch = false; break; }
          }
          if (setMatch) {
            return {
              match: false,
              message: `Natija ma'lumotlari to'g'ri, lekin qatorlar saralash tartibi (<code>ORDER BY</code>) mos kelmadi. Iltimos, shartda so'ralgan tartibni (${i + 1}-qatordan boshlab farq bor) tekshiring.`
            };
          }
          return {
            match: false,
            message: `${i + 1}-qatorda qiymat yoki saralash tartibi farq qildi.<br>Kutilgan: <code>${eSer[i]}</code><br>Olingan: <code>${uSer[i]}</code>`
          };
        }
      }
    } else {
      const uSorted = [...uSer].sort();
      const eSorted = [...eSer].sort();
      for (let i = 0; i < eSorted.length; i++) {
        if (uSorted[i] !== eSorted[i]) {
          return {
            match: false,
            message: `Natija ma'lumotlari mos kelmadi.<br>Kutilgan qator: <code>${eSorted[i]}</code><br>Sizning qatoringiz: <code>${uSorted[i]}</code>`
          };
        }
      }
    }

    return { match: true };
  }

  const API = {
    execute: executeSql,
    compareResults,
    resetPlannerState,
    getIndexCatalog: () => Array.from(indexCatalog.values()),
    detectDiagnostics() { return null; }
  };

  root.SQL_GRADER = API;
  root.SKYLINK_SQL_ENGINE = API;
  if (typeof module === 'object' && module.exports) {
    module.exports = API;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
