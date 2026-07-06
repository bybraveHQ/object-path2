'use strict';

const { test } = require('node:test');
const assert = require('node:assert');
const objectPath = require('../lib/object-path.js');

test('get: reads deep paths and falls back to defaultValue', () => {
  const obj = { a: { b: { c: 1 } }, arr: [10, 20] };
  assert.strictEqual(objectPath.get(obj, 'a.b.c'), 1);
  assert.strictEqual(objectPath.get(obj, ['a', 'b', 'c']), 1);
  assert.strictEqual(objectPath.get(obj, 'arr.1'), 20);
  assert.strictEqual(objectPath.get(obj, 'a.b.x', 'def'), 'def');
  assert.strictEqual(objectPath.get(null, 'a.b', 'def'), 'def');
});

test('set: writes deep paths and auto-creates containers', () => {
  const obj = {};
  objectPath.set(obj, 'a.b.c', 1);
  assert.deepStrictEqual(obj, { a: { b: { c: 1 } } });

  const obj2 = {};
  objectPath.set(obj2, 'a.0.b', 'v'); // numeric segment => array
  assert.deepStrictEqual(obj2, { a: [{ b: 'v' }] });
});

test('has / del / empty / push / insert / coalesce / ensureExists', () => {
  const obj = { a: { b: 1 }, list: [1, 2, 3], s: 'x', n: 5, flag: true };
  assert.strictEqual(objectPath.has(obj, 'a.b'), true);
  assert.strictEqual(objectPath.has(obj, 'a.z'), false);

  objectPath.del(obj, 'a.b');
  assert.strictEqual(objectPath.has(obj, 'a.b'), false);

  objectPath.push(obj, 'list', 4, 5);
  assert.deepStrictEqual(obj.list, [1, 2, 3, 4, 5]);

  objectPath.insert(obj, 'list', 0, 0);
  assert.strictEqual(obj.list[0], 0);

  objectPath.empty(obj, 's');
  assert.strictEqual(obj.s, '');
  objectPath.empty(obj, 'n');
  assert.strictEqual(obj.n, 0);
  objectPath.empty(obj, 'flag');
  assert.strictEqual(obj.flag, false);

  assert.strictEqual(objectPath.coalesce(obj, ['x.y', 'a', 'list'], 'def') !== 'def', true);

  const e = {};
  objectPath.ensureExists(e, 'p.q', 42);
  assert.strictEqual(objectPath.get(e, 'p.q'), 42);
  objectPath.ensureExists(e, 'p.q', 99); // does not replace
  assert.strictEqual(objectPath.get(e, 'p.q'), 42);
});

// Upstream #97 / #94: set through an intermediate `null` node must rebuild the
// container instead of throwing "Cannot set property of null".
test('fix #97/#94: set() rebuilds a null intermediate node (object)', () => {
  const obj = { a: null };
  assert.doesNotThrow(() => objectPath.set(obj, 'a.b', 'c'));
  assert.deepStrictEqual(obj, { a: { b: 'c' } });
});

test('fix #97/#94: set() rebuilds a null intermediate node (array)', () => {
  const obj = { a: null };
  objectPath.set(obj, 'a.0', 'first'); // numeric next segment => array
  assert.deepStrictEqual(obj, { a: ['first'] });
});

test('fix #97/#94: deeply nested null nodes are rebuilt along the whole path', () => {
  const obj = { a: null };
  objectPath.set(obj, 'a.b.c.d', 1);
  assert.deepStrictEqual(obj, { a: { b: { c: { d: 1 } } } });
});

// Prototype-pollution protection (upstream #100/#101, CVE class).
test('CVE: default instance does not pollute Object.prototype via __proto__', () => {
  const obj = {};
  objectPath.set(obj, '__proto__.polluted', 'yes');
  assert.strictEqual({}.polluted, undefined);
});

test('CVE: withInheritedProps throws on __proto__ / prototype / constructor', () => {
  assert.throws(
    () => objectPath.withInheritedProps.set({}, '__proto__.x', 1),
    /magic properties cannot be set/,
  );
  assert.throws(
    () => objectPath.withInheritedProps.set({}, 'prototype.x', 1),
    /magic properties cannot be set/,
  );
  assert.strictEqual({}.x, undefined);
});

// Regression guards for issues already fixed upstream in 0.11.8, kept green here.
test('regression #73: has() on a sparse array returns false, never throws', () => {
  const obj = { sparse: [1, undefined, 3] };
  assert.doesNotThrow(() => objectPath.has(obj, 'sparse.1.test'));
  assert.strictEqual(objectPath.has(obj, 'sparse.1.test'), false);
});

test('regression #74: del() removes props whose value is null', () => {
  const obj = { nullProp: null };
  objectPath.del(obj, 'nullProp');
  assert.strictEqual(Object.prototype.hasOwnProperty.call(obj, 'nullProp'), false);
});

// Bound mode: objectPath(obj) proxies every method with obj pre-bound.
test('bound mode: op(obj).get/set/has work without passing obj', () => {
  const obj = { a: { b: 1 } };
  const op = objectPath(obj);
  assert.strictEqual(op.get('a.b'), 1);
  op.set('a.c', 2);
  assert.strictEqual(op.has('a.c'), true);
});

test('create(): produces an independent instance honoring options', () => {
  const inherited = objectPath.create({ includeInheritedProps: true });
  assert.throws(() => inherited.set({}, '__proto__.x', 1), /magic properties/);
  assert.strictEqual(typeof objectPath.create, 'function');
});
