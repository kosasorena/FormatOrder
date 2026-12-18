import assert from 'node:assert/strict';
import test from 'node:test';
import { parseFormatOrder } from '../src/parser.js';

test('parses comments and typed placeholders', () => {
  const source = `
    // Python print template
    /* Multi-line comment */
    "print (\\"{Text:string}\\" * {Repeat:number})"
  `;
  const fo = parseFormatOrder(source, { strict: true });

  assert.deepEqual(fo.placeholders, ['Text', 'Repeat']);
  assert.equal(
    fo.format({ Text: 'Hi "dev"', Repeat: '3' }, { strict: true, escapeStrings: true }),
    'print (\\"Hi \\"dev\\"\\" * 3)'
  );
});
