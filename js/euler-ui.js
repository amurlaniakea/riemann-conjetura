// SPDX-License-Identifier: AGPL-3.0-or-later
// Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com> · GitHub: amurlaniakea
// https://github.com/amurlaniakea/riemann-conjetura
/* Módulo 9 · panel y lienzo. En Node exporta TEXTOS y HTML para los tests. */
(function (global) {
  'use strict';
  const TEXTOS = {
    m9_t: ["9 · Producto de Euler: los primos construyen ζ", "9 · Euler product: primes build ζ", "9 · Produit d'Euler : les premiers construisent ζ"],
    m9_d: ["Para Re s > 1, ζ(s) = Π (1 − p^(−s))^(−1). Añade primos y mira cómo el producto parcial se acerca a ζ(s).", "For Re s > 1, ζ(s) = Π (1 − p^(−s))^(−1). Add primes and watch the partial product approach ζ(s).", "Pour Re s > 1, ζ(s) = Π (1 − p^(−s))^(−1). Ajoutez des premiers et voyez le produit partiel s'approcher de ζ(s)."],
    m9_s: ["exponente s =", "exponent s =", "exposant s ="],
    m9_n: ["primos usados =", "primes used =", "premiers utilisés ="],
    m9_nota: ["En s = 1 el producto diverge (Euler, 1737): hay infinitos primos. Y Π_{p≤x}(1−1/p)^(−1) ~ e^γ·ln x, el tercer teorema de Mertens.", "At s = 1 the product diverges (Euler, 1737): there are infinitely many primes. And Π_{p≤x}(1−1/p)^(−1) ~ e^γ·ln x, Mertens' third theorem.", "En s = 1 le produit diverge (Euler, 1737) : il existe une infinité de premiers. Et Π_{p≤x}(1−1/p)^(−1) ~ e^γ·ln x, troisième théorème de Mertens."]
  };
  const HTML = '<article class="panel" id="panel-euler">' +
    '<h2 data-i18n="m9_t"></h2><p class="dim" data-i18n="m9_d"></p>' +
    '<label class="rango"><span data-i18n="m9_s"></span> <b id="v-es">2.00</b>' +
    '<input type="range" id="r-es" min="1" max="5" step="0.05" value="2"></label>' +
    '<label class="rango"><span data-i18n="m9_n"></span> <b id="v-en">50</b>' +
    '<input type="range" id="r-en" min="1" max="300" step="1" value="50"></label>' +
    '<canvas id="cv-euler" width="420" height="220" role="img" aria-label="Producto de Euler"></canvas>' +
    '<output class="lectura" id="out-euler" aria-live="polite">-</output>' +
    '<p class="dim" data-i18n="m9_nota"></p></article>';
  if (typeof module !== 'undefined' && module.exports) { module.exports = { TEXTOS: TEXTOS, HTML: HTML }; return; }
  const M = global.RHMat, E = global.RHEuler, I = global.RHI18n;
  Object.keys(TEXTOS).forEach(function (k) { I.D[k] = TEXTOS[k]; });
  const tmp = document.createElement('div');
  tmp.innerHTML = HTML;
  const grid = document.querySelector('.grid');
  while (tmp.firstChild) grid.appendChild(tmp.firstChild);
  const $ = s => document.querySelector(s);
  const col = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const P = M.criba(20000);
  function pintar() {
    const c = $('#cv-euler'); if (!c) return;
    const ctx = c.getContext('2d'), W = c.width, H = c.height;
    const s = +$('#r-es').value, N = +$('#r-en').value;
    $('#v-es').textContent = s.toFixed(2); $('#v-en').textContent = N;
    ctx.clearRect(0, 0, W, H);
    const vals = E.parciales(s, N, P), ref = s > 1.02 ? M.zeta(s, 0)[0] : null;
    const top = Math.max(vals[N-1], ref || 0)*1.08;
    const PX = k => 34 + (k - 1)/Math.max(1, N - 1)*(W - 44), PY = y => H - 18 - y/top*(H - 30);
    ctx.strokeStyle = col('--line'); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(34, 8); ctx.lineTo(34, H - 18); ctx.lineTo(W - 6, H - 18); ctx.stroke();
    if (ref) {
      ctx.strokeStyle = col('--verde'); ctx.setLineDash([5, 4]); ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(34, PY(ref)); ctx.lineTo(W - 6, PY(ref)); ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.strokeStyle = col('--oro'); ctx.lineWidth = 2; ctx.beginPath();
    vals.forEach(function (v, i) { i ? ctx.lineTo(PX(i + 1), PY(v)) : ctx.moveTo(PX(i + 1), PY(v)); });
    ctx.stroke();
    ctx.fillStyle = col('--cian');
    ctx.beginPath(); ctx.arc(PX(N), PY(vals[N-1]), 3.4, 0, 7); ctx.fill();
    ctx.fillStyle = col('--dim'); ctx.font = '11px system-ui, sans-serif';
    ctx.fillText('P_N(s)', 4, 14); ctx.fillText('N', W - 16, H - 4);
    let txt = 'P_' + N + '(' + s.toFixed(2) + ') = ' + vals[N-1].toFixed(6);
    if (ref) txt += ' · ζ(s) = ' + ref.toFixed(6) + ' · error rel = ' + (Math.abs(vals[N-1] - ref)/ref).toExponential(2);
    else txt += ' · e^γ·ln(p_N) = ' + (Math.exp(M.GAMMA)*Math.log(P[N-1])).toFixed(6);
    $('#out-euler').textContent = txt;
  }
  $('#r-es').addEventListener('input', pintar);
  $('#r-en').addEventListener('input', pintar);
  new MutationObserver(pintar).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-theme'] });
  pintar();
})(typeof globalThis !== 'undefined' ? globalThis : this);
