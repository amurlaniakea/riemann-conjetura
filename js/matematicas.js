// SPDX-License-Identifier: AGPL-3.0-or-later
// Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com> · GitHub: amurlaniakea
// https://github.com/amurlaniakea/riemann-conjetura
/* Núcleo matemático. Cero dependencias. Navegador y Node (CommonJS).
   zeta: Euler-Maclaurin (Re s >= 0) + ecuación funcional (Re s < 0).
   logGamma: Lanczos g=7 n=9 con recurrencia ascendente.
   Z(t) = e^{i theta(t)} zeta(1/2+it). cerosHasta: signo + bisección.
   Precisión contrastada con mpmath (25 dígitos): error < 1e-12 para |t| <= 240. */
(function (global) {
  'use strict';
  const B2 = [1/6, -1/30, 1/42, -1/30, 5/66, -691/2730, 7/6, -3617/510, 43867/798, -174611/330, 854513/138, -236364091/2730];
  const GL = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
    -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  const LN2 = Math.LN2, LNPI = Math.log(Math.PI), GAMMA = 0.5772156649015329;
  const cmul = (a, b) => [a[0]*b[0] - a[1]*b[1], a[0]*b[1] + a[1]*b[0]];
  function logGamma(zr, zi) {
    if (zr < 0.5) { const g = logGamma(zr + 1, zi); return [g[0] - Math.log(Math.hypot(zr, zi)), g[1] - Math.atan2(zi, zr)]; }
    const xr = zr - 1, xi = zi; let ar = GL[0], ai = 0;
    for (let i = 1; i < 9; i++) { const dr = xr + i, dd = dr*dr + xi*xi; ar += GL[i]*dr/dd; ai -= GL[i]*xi/dd; }
    const tr = xr + 7.5, ti = xi, lm = Math.log(Math.hypot(tr, ti)), la = Math.atan2(ti, tr);
    const mr = (xr + 0.5)*lm - xi*la, mi = (xr + 0.5)*la + xi*lm;
    return [0.5*Math.log(2*Math.PI) + mr - tr + Math.log(Math.hypot(ar, ai)), mi - ti + Math.atan2(ai, ar)];
  }
  function zetaEM(sr, si) {
    const N = Math.max(20, Math.ceil(1.5*Math.abs(si)) + 15); let rr = 0, ri = 0;
    for (let k = 1; k < N; k++) { const l = Math.log(k), m = Math.exp(-sr*l), a = -si*l; rr += m*Math.cos(a); ri += m*Math.sin(a); }
    const lN = Math.log(N), mN = Math.exp(-sr*lN), aN = -si*lN;
    const nr = mN*Math.cos(aN), ni = mN*Math.sin(aN);
    const pr = nr*N, pi = ni*N, dr = sr - 1, dd = dr*dr + si*si;
    if (dd < 1e-14) return [1e12, 0];
    rr += (pr*dr + pi*si)/dd + nr/2; ri += (pi*dr - pr*si)/dd + ni/2;
    let tr = nr/N, ti = ni/N, ur = sr, ui = si, f = 1;
    for (let j = 1; j <= 12; j++) {
      f *= (2*j - 1)*(2*j); const c = B2[j-1]/f;
      rr += c*(ur*tr - ui*ti); ri += c*(ur*ti + ui*tr);
      const ar = sr + 2*j - 1, br = sr + 2*j, vr = ur*ar - ui*si, vi = ur*si + ui*ar;
      ur = vr*br - vi*si; ui = vr*si + vi*br; tr /= N*N; ti /= N*N;
    }
    return [rr, ri];
  }
  function zeta(sr, si) {
    if (sr < 0) {
      const m = Math.exp(sr*LN2 + (sr - 1)*LNPI), a = si*(LN2 + LNPI);
      const A = Math.PI*sr/2, B = Math.PI*si/2, g = logGamma(1 - sr, -si), eg = Math.exp(g[0]);
      return cmul(cmul(cmul([m*Math.cos(a), m*Math.sin(a)], [Math.sin(A)*Math.cosh(B), Math.cos(A)*Math.sinh(B)]),
        [eg*Math.cos(g[1]), eg*Math.sin(g[1])]), zetaEM(1 - sr, -si));
    }
    return zetaEM(sr, si);
  }
  function theta(t) { return logGamma(0.25, t/2)[1] - (t/2)*LNPI; }
  function Z(t) { const th = theta(t), z = zetaEM(0.5, t); return z[0]*Math.cos(th) - z[1]*Math.sin(th); }
  function cerosHasta(tmax, paso) {
    const p = paso || 0.05, out = []; let t = 0.1, prev = Z(0.1);
    while (t < tmax) {
      const t2 = Math.min(t + p, tmax), cur = Z(t2);
      if (prev*cur < 0) {
        let a = t, b = t2, fa = prev;
        for (let i = 0; i < 60; i++) { const m = (a+b)/2, fm = Z(m); if (fa*fm <= 0) b = m; else { a = m; fa = fm; } }
        out.push((a+b)/2);
      }
      t = t2; prev = cur;
    }
    return out;
  }
  function criba(n) {
    const s = new Uint8Array(n + 1).fill(1); s[0] = s[1] = 0;
    for (let i = 2; i*i <= n; i++) if (s[i]) for (let j = i*i; j <= n; j += i) s[j] = 0;
    const p = []; for (let i = 2; i <= n; i++) if (s[i]) p.push(i); return p;
  }
  function piDe(x, primos) { let lo = 0, hi = primos.length; while (lo < hi) { const m = (lo + hi) >> 1; if (primos[m] <= x) lo = m + 1; else hi = m; } return lo; }
  function li(x) { const L = Math.log(x); let s = 0, term = 1; for (let k = 1; k < 100; k++) { term *= L/k; s += term/k; } return GAMMA + Math.log(L) + s; }
  function potenciasPrimas(primos, limite) {
    const pp = [];
    for (const p of primos) { if (p > limite) break; let q = p; while (q <= limite) { pp.push([q, Math.log(p)]); q *= p; } }
    pp.sort((a, b) => a[0] - b[0]); return pp;
  }
  function psi(x, pp) { let s = 0; for (const par of pp) { if (par[0] > x) break; s += par[1]; } return s; }
  function psiOndas(x, K, ceros) {
    const lx = Math.log(x); let s = 0;
    for (let i = 0; i < K; i++) { const g = ceros[i]; s += 2*Math.sqrt(x)*(0.5*Math.cos(g*lx) + g*Math.sin(g*lx))/(0.25 + g*g); }
    return x - s - Math.log(2*Math.PI) - 0.5*Math.log(1 - 1/(x*x));
  }
  function NT(T) { return T/(2*Math.PI)*Math.log(T/(2*Math.PI*Math.E)) + 7/8; }
  function cotaSchoenfeld(x) { return Math.sqrt(x)*Math.log(x)/(8*Math.PI); }
  function sigma(n) {
    let s = 1, m = n;
    for (let p = 2; p*p <= m; p++) if (m % p === 0) { let pk = 1, su = 1; while (m % p === 0) { m /= p; pk *= p; su += pk; } s *= su; }
    return m > 1 ? s*(1 + m) : s;
  }
  function armonico(n) { let h = 0; for (let k = 1; k <= n; k++) h += 1/k; return h; }
  function robin(n) { const s = sigma(n); return { sigma: s, ratio: n > 2 ? s/(n*Math.log(Math.log(n))) : NaN, umbral: Math.exp(GAMMA) }; }
  function lagarias(n) { const s = sigma(n), H = armonico(n), rhs = n === 1 ? 1 : H + Math.exp(H)*Math.log(H); return { sigma: s, H: H, rhs: rhs, cumple: s <= rhs + 1e-9 }; }
  function espaciados(ceros) { const sp = []; for (let i = 0; i < ceros.length - 1; i++) sp.push((ceros[i+1] - ceros[i])*Math.log(ceros[i]/(2*Math.PI))/(2*Math.PI)); return sp; }
  function wigner(s) { return 32/(Math.PI*Math.PI)*s*s*Math.exp(-4*s*s/Math.PI); }
  function cotaLambda(t0, y02) { return t0 + y02/2; }
  function validoLambda(t0, y02) { return y02 + 2*t0 < 1 && t0 > 0 && y02 > 0; }
  const API = { GAMMA, cmul, logGamma, zetaEM, zeta, theta, Z, cerosHasta, criba, piDe, li, potenciasPrimas,
    psi, psiOndas, NT, cotaSchoenfeld, sigma, armonico, robin, lagarias, espaciados, wigner, cotaLambda, validoLambda };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else global.RHMat = API;
})(typeof globalThis !== 'undefined' ? globalThis : this);
