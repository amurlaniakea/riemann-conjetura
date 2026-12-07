// SPDX-License-Identifier: AGPL-3.0-or-later
// Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com> · GitHub: amurlaniakea
// https://github.com/amurlaniakea/riemann-conjetura
/* Módulo 9 · Producto de Euler: zeta(s) = prod_p (1 - p^-s)^-1 para Re s > 1.
   En s = 1 diverge (Euler, 1737): hay infinitos primos.
   Tercer teorema de Mertens: prod_{p<=x} (1 - 1/p)^-1 ~ e^gamma · ln x. */
(function (global) {
  'use strict';
  function productoEuler(s, N, primos) {
    let p = 1;
    for (let i = 0; i < N && i < primos.length; i++) p /= (1 - Math.pow(primos[i], -s));
    return p;
  }
  function parciales(s, N, primos) {
    const out = []; let p = 1;
    for (let i = 0; i < N && i < primos.length; i++) { p /= (1 - Math.pow(primos[i], -s)); out.push(p); }
    return out;
  }
  function mertensTercero(x, primos) {
    let p = 1;
    for (const q of primos) { if (q > x) break; p /= (1 - 1/q); }
    return { producto: p, asintotica: Math.exp(0.5772156649015329)*Math.log(x) };
  }
  const API = { productoEuler, parciales, mertensTercero };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else global.RHEuler = API;
})(typeof globalThis !== 'undefined' ? globalThis : this);
/* Helpers: serie de productos parciales y cota del tercer teorema de Mertens. */
(function (global) {
  "use strict";
  const API = (typeof module !== "undefined" && module.exports) ? module.exports : global.RHEuler;
  if (!API.serieProductos) API.serieProductos = function (s, N, primos) {
    const out = [], k = Math.min(N, primos.length);
    for (let i = 1; i <= k; i++) out.push(API.productoEuler(s, i, primos));
    return out;
  };
  if (!API.cotaMertensTercero) API.cotaMertensTercero = function (x) { return Math.exp(0.5772156649015329)*Math.log(x); };
})(typeof globalThis !== "undefined" ? globalThis : this);
