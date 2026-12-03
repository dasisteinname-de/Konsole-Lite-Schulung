const assert = require('node:assert/strict');
const { test } = require('node:test');
const { pageGroup } = require('../../navigation-discussion.js');

test('ten pages retain seven positions, with three usable titles in the second group', () => {
  assert.deepEqual(pageGroup(10, 0).pages, [0, 1, 2, 3, 4, 5, 6]);
  assert.deepEqual(pageGroup(10, 7).pages, [7, 8, 9, null, null, null, null]);
});

test('INFO and Vakuum retain two and six unused positions', () => {
  assert.deepEqual(pageGroup(5, 0).pages, [0, 1, 2, 3, 4, null, null]);
  assert.deepEqual(pageGroup(1, 0).pages, [0, null, null, null, null, null, null]);
});

test('paging at both ends stays within existing groups', () => {
  assert.equal(pageGroup(10, -7).first, 0);
  assert.equal(pageGroup(10, 14).first, 7);
  assert.equal(pageGroup(1, 7).first, 0);
});

test('larger discussion examples lose no titles across groups', () => {
  const found = [0, 7, 14].flatMap(first => pageGroup(20, first).pages.filter(index => index !== null));
  assert.deepEqual(found, Array.from({ length: 20 }, (_, i) => i));
});
