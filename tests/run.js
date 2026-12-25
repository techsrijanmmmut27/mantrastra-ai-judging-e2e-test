import assert from 'node:assert/strict';
import { isTokenValid } from '../src/auth.js';
import { checkRateLimit } from '../src/rateLimit.js';

const results = [];
function run(id, issue, fn) {
  try { fn(); results.push({ id, issue, status: 'passed' }); }
  catch (e) { results.push({ id, issue, status: 'failed', error: String(e.message) }); }
}

run('auth-valid', 'issue-1', () => assert.equal(isTokenValid({ sub: 'u1', exp: 2000 }, 1000), true));
run('auth-expired', 'issue-1', () => assert.equal(isTokenValid({ sub: 'u1', exp: 500 }, 1000), false));
run('rl-under', 'issue-2', () => assert.deepEqual(checkRateLimit(2, 5), { allowed: true, status: 200 }));
run('rl-over', 'issue-2', () => assert.deepEqual(checkRateLimit(5, 5), { allowed: false, status: 429 }));

console.log(JSON.stringify(results));
process.exit(results.some((r) => r.status === 'failed') ? 1 : 0);
