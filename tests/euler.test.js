// SPDX-License-Identifier: AGPL-3.0-or-later
// Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com> · GitHub: amurlaniakea
// https://github.com/amurlaniakea/riemann-conjetura
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const M = require("../js/matematicas.js");
const E = require("../js/euler.js");
const U = require("../js/euler-ui.js");
const P = M.criba(20000);
const cerca = (a,b,t,m) => assert.ok(Math.abs(a-b)<=t, m+": "+a+" vs "+b);
test("M9: un solo primo reproduce el factor de Euler", () => {
  cerca(E.productoEuler(3,1,P), 8/7, 1e-12, "p=2 s=3");
  cerca(E.productoEuler(3,2,P), (8/7)*(27/26), 1e-12, "p=2,3 s=3");
  cerca(E.productoEuler(2,1,P), 4/3, 1e-12, "p=2 s=2");
});
test("M9: converge a zeta(2) por debajo", () => {
  const p = E.productoEuler(2,P.length,P), z = Math.PI*Math.PI/6;
  assert.ok(p < z); cerca(p, z, 1e-4, "zeta(2)");
});
test("M9: convergencia monotona", () => {
  const v = E.serieProductos(2,200,P);
  assert.equal(v.length,200);
  for (let i=1;i<v.length;i++) assert.ok(v[i]>v[i-1]);
});
test("M9: zeta(3) con el producto", () => {
  cerca(E.productoEuler(3,P.length,P), 1.2020569031595943, 1e-7, "zeta(3)");
});
test("M9: textos trilingues y claves del panel", () => {
  Object.keys(U.TEXTOS).forEach(k => assert.equal(U.TEXTOS[k].length,3,k));
  const u = [...U.HTML.matchAll(/data-i18n="([^"]+)"/g)].map(m => m[1]);
  assert.ok(u.length>=5); u.forEach(k => assert.ok(U.TEXTOS[k],k));
});
test("M9: s=1 diverge y tercer teorema de Mertens", () => {
  let prod = 1, inv = 1;
  for (const p of P) { prod *= (1 - 1/p); inv /= (1 - 1/p); }
  const g = Math.exp(0.5772156649015329), c = g*Math.log(20000);
  assert.ok(inv > 10, "producto inverso " + inv);
  assert.ok(Math.abs(inv/c - 1) < 0.05, "razon inversa " + inv/c);
  assert.ok(Math.abs(prod*c - 1) < 0.05, "razon directa " + prod*c);
  const v = E.mertensTercero(20000, P);
  const w = (v && typeof v === "object") ? v.producto : v; cerca(w, inv, 1e-6, "mertensTercero"); if (v && v.asintotica) cerca(v.asintotica, c, 1e-9, "asintotica");
  const pa = E.parciales(2, 5, P);
  if (Array.isArray(pa) && pa.length === 5) cerca(pa[4], E.productoEuler(2,5,P), 1e-12, "parciales");
  assert.ok(E.productoEuler(1, 300, P) > E.productoEuler(1, 50, P));
});
