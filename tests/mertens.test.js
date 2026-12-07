// SPDX-License-Identifier: AGPL-3.0-or-later
// Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com> · GitHub: amurlaniakea
// https://github.com/amurlaniakea/riemann-conjetura
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const X = require('../js/mertens.js');
const U = require('../js/mertens-ui.js');
const MU = X.cribaMu(100000), TAB = X.tablaM(MU);

test('M8: mu por criba coincide con factorizacion independiente', () => {
  for (let n = 1; n <= 3000; n++) assert.equal(MU[n], X.muDirecto(n), 'mu(' + n + ')');
});
test('M8: mu en {-1,0,1} y mu(1)=1', () => {
  assert.equal(MU[1], 1);
  for (let n = 1; n <= 20000; n++) assert.ok(MU[n] >= -1 && MU[n] <= 1);
  assert.equal(MU[4], 0); assert.equal(MU[6], 1); assert.equal(MU[30], -1);
});
test('M8: valores clasicos de M(x)', () => {
  assert.equal(TAB[10], -1); assert.equal(TAB[100], 1); assert.equal(TAB[1000], 2);
  assert.equal(TAB[10000], -23); assert.equal(TAB[100000], -48);
});
test('M8: M(x) crece por debajo de sqrt(x) en el rango dibujado', () => {
  const r = X.maxRatio(TAB, 20000);
  assert.ok(r < 1, 'max |M(x)|/sqrt(x) = ' + r);
  assert.ok(r > 0.5, 'el maximo no es trivial');
});
test('M8: textos trilingues y claves del panel', () => {
  Object.keys(U.TEXTOS).forEach(k => {
    assert.equal(U.TEXTOS[k].length, 3, k);
    U.TEXTOS[k].forEach(t => assert.ok(t.trim().length > 0, k));
  });
  const usadas = [...U.HTML.matchAll(/data-i18n="([^"]+)"/g)].map(m => m[1]);
  assert.ok(usadas.length >= 4);
  usadas.forEach(k => assert.ok(U.TEXTOS[k], 'clave huerfana ' + k));
  assert.ok(U.HTML.includes('cv-mertens') && U.HTML.includes('SPDX') === false);
});
