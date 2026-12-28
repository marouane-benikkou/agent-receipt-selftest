import test from 'node:test';
import assert from 'node:assert/strict';

test('one and one is two', () => {
  assert.equal(1 + 1, 2);
});

test('zero is falsy', () => {
  assert.equal(Boolean(0), false);
});
