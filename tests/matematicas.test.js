// SPDX-License-Identifier: AGPL-3.0-or-later
// Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com> · GitHub: amurlaniakea
// https://github.com/amurlaniakea/riemann-conjetura
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const M = require('../js/matematicas.js');
const D = require('../js/datos.js');
const cerca = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, msg + ': ' + a + ' vs ' + b);

test('zeta: valores clasicos', () => {
  cerca(M.zeta(2, 0)[0], Math.PI*Math.PI/6, 1e-12, 'zeta(2)');
  cerca(M.zeta(0, 0)[0], -0.5, 1e-12, 'zeta(0)');
  cerca(M.zeta(-1, 0)[0], -1/12, 1e-12, 'zeta(-1)');
  cerca(M.zeta(-3, 0)[0], 1/120, 1e-12, 'zeta(-3)');
  cerca(M.zeta(3, 0)[0], 1.2020569031595943, 1e-12, 'Apery');
});
test('zeta: ceros triviales y ecuacion funcional', () => {
  [-2, -4, -6, -8].forEach(s => cerca(M.zeta(s, 0)[0], 0, 1e-11, 'cero trivial ' + s));
  cerca(M.zeta(-8.5, 1)[0], -0.00640964500646, 1e-10, 'Re zeta(-8.5+i)');
  cerca(M.zeta(-8.5, 1)[1], 0.0126939203596, 1e-10, 'Im zeta(-8.5+i)');
});
test('theta y Z de Hardy', () => {
  cerca(M.theta(100), 87.97216523178722, 1e-9, 'theta(100)');
  cerca(M.Z(10), -1.5491945461810244, 1e-9, 'Z(10)');
  cerca(M.Z(D.CEROS[0]), 0, 1e-9, 'Z en el primer cero');
});
test('ceros calculados coinciden con la tabla (100 ceros)', () => {
  const c = M.cerosHasta(D.ALTURA_MAX);
  assert.equal(c.length, D.CEROS.length);
  for (let i = 0; i < c.length; i++) cerca(c[i], D.CEROS[i], 1e-9, 'cero ' + (i + 1));
});
test('tabla de ceros: orden y extremos', () => {
  assert.equal(D.CEROS.length, 100);
  cerca(D.CEROS[0], 14.134725141734693, 1e-9, 'primer cero');
  cerca(D.CEROS[99], 236.52422966581620, 1e-9, 'cero 100');
  for (let i = 1; i < 100; i++) assert.ok(D.CEROS[i] > D.CEROS[i-1]);
});
test('conteo de ceros N(T) de Riemann-von Mangoldt', () => {
  assert.equal(D.CEROS.filter(g => g <= 100).length, 29);
  cerca(M.NT(100), 29.00234358732535, 1e-8, 'N(100)');
});
test('primos y li(x)', () => {
  const P = M.criba(20000);
  assert.equal(M.piDe(10, P), 4); assert.equal(M.piDe(100, P), 25);
  assert.equal(M.piDe(1000, P), 168); assert.equal(M.piDe(10000, P), 1229);
  cerca(M.li(2), 1.0451637801174, 1e-9, 'li(2)');
  cerca(M.li(1000), 177.6096579901526, 1e-8, 'li(1000)');
  cerca(M.li(1e6), 78627.54915946218, 1e-6, 'li(1e6)');
});
test('formula explicita converge a psi', () => {
  const P = M.criba(200), pp = M.potenciasPrimas(P, 200);
  cerca(M.psi(100, pp), 94.0453112293574, 1e-9, 'psi(100)');
  const err0 = Math.abs(M.psiOndas(100, 0, D.CEROS) - M.psi(100, pp));
  const err100 = Math.abs(M.psiOndas(100, 100, D.CEROS) - M.psi(100, pp));
  assert.ok(err100 < err0, 'mas ondas debe mejorar');
  assert.ok(err100 < 2, 'error con 100 ondas');
});
test('Robin y Lagarias', () => {
  assert.equal(M.sigma(5040), 19344);
  cerca(M.robin(5040).umbral, 1.7810724179901979, 1e-12, 'e^gamma');
  const P = [];
  for (let n = 3; n <= 60000; n++) if (M.robin(n).ratio > M.robin(n).umbral) P.push(n);
  assert.deepEqual(P, [3,4,5,6,8,9,10,12,16,18,20,24,30,36,48,60,72,84,120,180,240,360,720,840,2520,5040]);
  for (let n = 1; n <= 2000; n++) assert.ok(M.lagarias(n).cumple, 'Lagarias n=' + n);
});
test('espaciados GUE y criterio Lambda', () => {
  const sp = M.espaciados(D.CEROS), media = sp.reduce((a, b) => a + b, 0)/sp.length;
  assert.equal(sp.length, 99); cerca(media, 0.9951918006943504, 1e-6, 'media espaciados');
  assert.ok(Math.min.apply(null, sp) > 0.3, 'repulsion de ceros');
  cerca(M.wigner(1), 32/(Math.PI*Math.PI)*Math.exp(-4/Math.PI), 1e-12, 'Wigner');
  cerca(M.cotaLambda(0.16125, 0.0350708), 0.1787854, 1e-9, 'cota Lambda');
  assert.ok(M.validoLambda(0.16125, 0.0350708)); assert.ok(!M.validoLambda(0.45, 0.6));
});
