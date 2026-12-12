import assert from 'node:assert/strict';
import { anniversary } from './src/anniversary.js';

for (const [date, days, next, years] of [
  ['2026-06-01', 0, 2027, 0],
  ['2027-05-31T20:59:59Z', 364, 2027, 0],
  ['2027-05-31T21:00:00Z', 365, 2028, 1],
  ['2027-06-02', 366, 2028, 0],
  ['2028-06-01', 731, 2029, 2],
]) {
  assert.deepEqual(anniversary(new Date(date)), { days, next, years });
}
