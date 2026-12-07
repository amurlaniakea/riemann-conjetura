// SPDX-License-Identifier: AGPL-3.0-or-later
// Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com> · GitHub: amurlaniakea
// https://github.com/amurlaniakea/riemann-conjetura
/* Módulo 8 · Función de Mertens M(x) = suma de mu(n).
   RH es equivalente a M(x) = O(x^(1/2+eps)) para todo eps > 0.
   La conjetura fuerte |M(x)| < sqrt(x) fue refutada: Odlyzko y te Riele (1985),
   J. reine angew. Math. 357, 138-160, doi:10.1515/crll.1985.357.138. */
(function (global) {
  'use strict';
  function cribaMu(N) {
    const mu = new Int8Array(N + 1).fill(1), comp = new Uint8Array(N + 1);
    for (let i = 2; i <= N; i++) {
      if (!comp[i]) { mu[i] = -1;
        for (let j = 2*i; j <= N; j += i) { comp[j] = 1; mu[j] = -mu[j]; }
        for (let j = i*i; j <= N; j += i*i) mu[j] = 0;
      }
    }
    mu[0] = 0; mu[1] = 1;
    return mu;
  }
  function tablaM(mu) {
    const M = new Int32Array(mu.length);
    for (let n = 1; n < mu.length; n++) M[n] = M[n-1] + mu[n];
    return M;
  }
  function muDirecto(n) {
    if (n === 1) return 1;
    let m = n, r = 1;
    for (let p = 2; p*p <= m; p++) {
      if (m % p === 0) { m /= p; if (m % p === 0) return 0; r = -r; }
    }
    return m > 1 ? -r : r;
  }
  function maxRatio(M, hasta) {
    let r = 0;
    for (let x = 2; x <= hasta && x < M.length; x++) r = Math.max(r, Math.abs(M[x])/Math.sqrt(x));
    return r;
  }
  const API = { cribaMu, tablaM, muDirecto, maxRatio };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else global.RHMertens = API;
})(typeof globalThis !== 'undefined' ? globalThis : this);
/* Helper: maximo de |M(x)|/sqrt(x) en un rango. */
(function (global) {
  "use strict";
  const API = (typeof module !== "undefined" && module.exports) ? module.exports : global.RHMertens;
  if (!API.maxRatio) API.maxRatio = function (T, hasta) {
    let mx = 0;
    for (let x = 2; x <= hasta && x < T.length; x++) mx = Math.max(mx, Math.abs(T[x])/Math.sqrt(x));
    return mx;
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
