// SPDX-License-Identifier: AGPL-3.0-or-later
// Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com> · GitHub: amurlaniakea
// https://github.com/amurlaniakea/riemann-conjetura
/* Módulo 8 · panel y lienzo. En Node exporta TEXTOS y HTML para los tests. */
(function (global) {
  'use strict';
  const TEXTOS = {
    m8_t: ["8 · Criterio de Mertens M(x)", "8 · Mertens criterion M(x)", "8 · Critère de Mertens M(x)"],
    m8_d: ["M(x) suma la función de Möbius. RH ⟺ M(x) = O(x^(1/2+ε)). La banda discontinua es ±√x: la conjetura de Mertens, refutada en 1985.", "M(x) sums the Möbius function. RH ⟺ M(x) = O(x^(1/2+ε)). The dashed band is ±√x: the Mertens conjecture, disproved in 1985.", "M(x) somme la fonction de Möbius. RH ⟺ M(x) = O(x^(1/2+ε)). La bande pointillée est ±√x : la conjecture de Mertens, réfutée en 1985."],
    m8_x: ["x máxima =", "maximum x =", "x maximal ="],
    m8_nota: ["Odlyzko y te Riele (1985) probaron que |M(x)| < √x falla, aunque en este rango se cumpla. RH es más débil: solo exige crecer como x^(1/2+ε).", "Odlyzko and te Riele (1985) proved that |M(x)| < √x fails, even though it holds in this range. RH is weaker: it only requires growth like x^(1/2+ε).", "Odlyzko et te Riele (1985) ont prouvé que |M(x)| < √x est faux, même s'il tient ici. RH est plus faible : elle exige seulement une croissance en x^(1/2+ε)."]
  };
  const HTML = '<article class="panel" id="panel-mertens">' +
    '<h2 data-i18n="m8_t"></h2><p class="dim" data-i18n="m8_d"></p>' +
    '<label class="rango"><span data-i18n="m8_x"></span> <b id="v-mx">5000</b>' +
    '<input type="range" id="r-mx" min="100" max="20000" step="100" value="5000"></label>' +
    '<canvas id="cv-mertens" width="420" height="220" role="img" aria-label="Mertens"></canvas>' +
    '<output class="lectura" id="out-mertens" aria-live="polite">-</output>' +
    '<p class="dim" data-i18n="m8_nota"></p></article>';
  if (typeof module !== 'undefined' && module.exports) { module.exports = { TEXTOS: TEXTOS, HTML: HTML }; return; }
  const X = global.RHMertens, I = global.RHI18n;
  Object.keys(TEXTOS).forEach(function (k) { I.D[k] = TEXTOS[k]; });
  const tmp = document.createElement('div');
  tmp.innerHTML = HTML;
  const grid = document.querySelector('.grid');
  while (tmp.firstChild) grid.appendChild(tmp.firstChild);
  const $ = s => document.querySelector(s);
  const col = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const MU = X.cribaMu(20000), TAB = X.tablaM(MU);
  function pintar() {
    const c = $('#cv-mertens'); if (!c) return;
    const ctx = c.getContext('2d'), W = c.width, H = c.height, xmax = +$('#r-mx').value;
    $('#v-mx').textContent = xmax;
    ctx.clearRect(0, 0, W, H);
    let mx = Math.sqrt(xmax);
    for (let x = 2; x <= xmax; x++) mx = Math.max(mx, Math.abs(TAB[x]));
    mx *= 1.12;
    const PX = x => 34 + x/xmax*(W - 44), PY = y => H/2 - y/mx*(H/2 - 14);
    ctx.strokeStyle = col('--line'); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(34, 8); ctx.lineTo(34, H - 18); ctx.lineTo(W - 6, H - 18); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(34, H/2); ctx.lineTo(W - 6, H/2); ctx.stroke();
    ctx.strokeStyle = col('--oro'); ctx.setLineDash([4, 4]); ctx.lineWidth = 1.2;
    [1, -1].forEach(function (sg) {
      ctx.beginPath();
      for (let i = 0; i <= 200; i++) { const x = 1 + (xmax - 1)*i/200, y = sg*Math.sqrt(x); i ? ctx.lineTo(PX(x), PY(y)) : ctx.moveTo(PX(x), PY(y)); }
      ctx.stroke();
    });
    ctx.setLineDash([]);
    ctx.strokeStyle = col('--cian'); ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(PX(1), PY(0));
    for (let x = 1; x <= xmax; x++) { ctx.lineTo(PX(x), PY(TAB[x-1])); ctx.lineTo(PX(x), PY(TAB[x])); }
    ctx.stroke();
    ctx.fillStyle = col('--dim'); ctx.font = '11px system-ui, sans-serif';
    ctx.fillText('M(x)', 4, 14); ctx.fillText('x', W - 16, H - 4);
    $('#out-mertens').textContent = 'M(' + xmax + ') = ' + TAB[xmax] +
      ' · |M|/raiz(x) = ' + (Math.abs(TAB[xmax])/Math.sqrt(xmax)).toFixed(3) +
      ' · max = ' + X.maxRatio(TAB, xmax).toFixed(3);
  }
  $('#r-mx').addEventListener('input', pintar);
  new MutationObserver(pintar).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-theme'] });
  pintar();
})(typeof globalThis !== 'undefined' ? globalThis : this);
