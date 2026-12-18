import assert from 'node:assert/strict';
import test from 'node:test';
import { coerceValue } from '../src/types.js';

test('coerces boolean, number, array, and json types', () => {
  assert.equal(coerceValue('42', 'number', 'n', { strict: true }), '42');
  assert.equal(coerceValue('yes', 'boolean', 'b', { strict: true }), 'true');
  assert.equal(coerceValue('a, b, c', 'string[]', 'tags'), '["a","b","c"]');
  assert.equal(coerceValue('1, 2, 3', 'number[]', 'nums', { strict: true }), '[1,2,3]');
  assert.equal(coerceValue({ ok: true }, 'json', 'data'), '{"ok":true}');
});
