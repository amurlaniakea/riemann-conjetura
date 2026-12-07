// SPDX-License-Identifier: AGPL-3.0-or-later
// Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com> · GitHub: amurlaniakea
// https://github.com/amurlaniakea/riemann-conjetura
/* Capa visual: Canvas 2D nativo, sin librerías. */
(function (global) {
  'use strict';
  const M = global.RHMat, D = global.RHDatos;
  const $ = s => document.querySelector(s);
  const col = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const VISTAS = { banda: { x0: -0.5, x1: 1.5, y0: -2, y1: 50 }, plano: { x0: -10, x1: 4, y0: -7, y1: 7 } };
  let vista = VISTAS.banda, token = 0;
  function ejes(ctx, W, H, pad) { ctx.strokeStyle = col('--line'); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pad, 8); ctx.lineTo(pad, H - 18); ctx.lineTo(W - 6, H - 18); ctx.stroke(); }
  function rotulos(ctx, W, H, ey, ex) { ctx.fillStyle = col('--dim'); ctx.font = '11px system-ui, sans-serif'; ctx.fillText(ey, 4, 14); ctx.fillText(ex, W - 16, H - 4); }
  function hsl(h, s, l) {
    const a = s*Math.min(l, 1 - l);
    const f = n => { const k = (n + h*12) % 12; return l - a*Math.max(-1, Math.min(k - 3, Math.min(9 - k, 1))); };
    return [255*f(0) | 0, 255*f(8) | 0, 255*f(4) | 0];
  }
  function pintarMapa() {
    const c = $('#cv-mapa'); if (!c) return;
    const ctx = c.getContext('2d'), W = c.width, H = c.height, img = ctx.createImageData(W, H), d = img.data, v = vista, mio = ++token;
    const X = s => (s - v.x0)/(v.x1 - v.x0)*W, Y = s => (v.y1 - s)/(v.y1 - v.y0)*H;
    let j = 0;
    (function bloque() {
      if (mio !== token) return;
      const fin = Math.min(j + 25, H);
      for (; j < fin; j++) {
        const si = v.y1 - (j + 0.5)*(v.y1 - v.y0)/H;
        for (let i = 0; i < W; i++) {
          const sr = v.x0 + (i + 0.5)*(v.x1 - v.x0)/W, z = M.zeta(sr, si), m = Math.hypot(z[0], z[1]);
          const h = (Math.atan2(z[1], z[0]) + Math.PI)/(2*Math.PI), lg = Math.log(m + 1e-300);
          const an = 0.5 + 0.5*Math.cos(lg*Math.PI/Math.LN2), l = (0.10 + 0.90*(m/(1 + m)))*(0.74 + 0.26*an);
          const rgb = hsl(h, 0.85, Math.min(0.92, l*0.7 + 0.05)), p = (j*W + i)*4;
          d[p] = rgb[0]; d[p+1] = rgb[1]; d[p+2] = rgb[2]; d[p+3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      if (j < H) { requestAnimationFrame(bloque); return; }
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1;
      if (v.y0 < 0 && v.y1 > 0) { ctx.beginPath(); ctx.moveTo(0, Y(0)); ctx.lineTo(W, Y(0)); ctx.stroke(); }
      ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(X(0.5), 0); ctx.lineTo(X(0.5), H); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#fff';
      D.CEROS.forEach(g => { if (g > v.y0 && g < v.y1) { ctx.beginPath(); ctx.arc(X(0.5), Y(g), 2.6, 0, 7); ctx.fill(); } });
      ctx.font = '11px system-ui, sans-serif';
      if (v === VISTAS.plano) { [-2, -4, -6, -8].forEach(s => { ctx.beginPath(); ctx.arc(X(s), Y(0), 3.2, 0, 7); ctx.stroke(); }); ctx.fillText('s=1', X(1) + 4, Y(0) - 6); }
      ctx.fillText('Re s = 1/2', X(0.5) + 5, 14); ctx.restore();
    })();
  }
  function pintarZ(errMax) {
    const c = $('#cv-z'); if (!c) return;
    const ctx = c.getContext('2d'), W = c.width, H = c.height, tmax = +$('#r-altura').value;
    $('#v-altura').textContent = tmax; ctx.clearRect(0, 0, W, H);
    const N = 600, pts = []; let mx = 1e-9;
    for (let i = 0; i <= N; i++) { const t = tmax*i/N, y = M.Z(t); pts.push([t, y]); mx = Math.max(mx, Math.abs(y)); }
    const X = t => 34 + t/tmax*(W - 44), Y = y => H/2 - y/mx*(H/2 - 18);
    ejes(ctx, W, H, 34);
    ctx.strokeStyle = col('--line'); ctx.beginPath(); ctx.moveTo(34, H/2); ctx.lineTo(W - 6, H/2); ctx.stroke();
    ctx.strokeStyle = col('--cian'); ctx.lineWidth = 2; ctx.beginPath();
    pts.forEach((p, i) => i ? ctx.lineTo(X(p[0]), Y(p[1])) : ctx.moveTo(X(p[0]), Y(p[1]))); ctx.stroke();
    const vis = D.CEROS.filter(g => g <= tmax);
    ctx.fillStyle = col('--verde'); vis.forEach(g => { ctx.beginPath(); ctx.arc(X(g), Y(0), 3.2, 0, 7); ctx.fill(); });
    rotulos(ctx, W, H, 'Z(t)', 't');
    $('#n-ceros').textContent = vis.length;
    if (errMax !== undefined) $('#err-ceros').textContent = errMax.toExponential(1);
  }
  function pintarPrimos(primos) {
    const c = $('#cv-primos'); if (!c) return;
    const ctx = c.getContext('2d'), W = c.width, H = c.height, xmax = +$('#r-xmax').value;
    $('#v-xmax').textContent = xmax; ctx.clearRect(0, 0, W, H);
    const top = M.li(xmax)*1.06, X = x => 34 + x/xmax*(W - 44), Y = y => H - 18 - y/top*(H - 30);
    ejes(ctx, W, H, 34);
    ctx.fillStyle = 'rgba(55,224,139,.18)'; ctx.beginPath();
    for (let i = 0; i <= 200; i++) { const x = 2 + xmax*i/200; ctx.lineTo(X(x), Y(M.li(x) + M.cotaSchoenfeld(x))); }
    for (let i = 200; i >= 0; i--) { const x = 2 + xmax*i/200; ctx.lineTo(X(x), Y(M.li(x) - M.cotaSchoenfeld(x))); }
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = col('--cian'); ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i <= 200; i++) { const x = 2 + xmax*i/200; i ? ctx.lineTo(X(x), Y(M.li(x))) : ctx.moveTo(X(x), Y(M.li(x))); }
    ctx.stroke();
    ctx.strokeStyle = col('--txt'); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(X(0), Y(0));
    let n = 0;
    for (const p of primos) { if (p > xmax) break; ctx.lineTo(X(p), Y(n)); n++; ctx.lineTo(X(p), Y(n)); }
    ctx.lineTo(X(xmax), Y(n)); ctx.stroke();
    rotulos(ctx, W, H, 'pi(x), li(x)', 'x');
    const real = M.piDe(xmax, primos), teor = M.li(xmax);
    $('#out-primos').textContent = 'π(' + xmax + ') = ' + real + ' · li = ' + teor.toFixed(2) + ' · |Δ| = ' + Math.abs(teor - real).toFixed(2) + ' · cota = ' + M.cotaSchoenfeld(xmax).toFixed(2);
  }
  function pintarExpl(pp) {
    const c = $('#cv-expl'); if (!c) return;
    const ctx = c.getContext('2d'), W = c.width, H = c.height, K = +$('#r-k').value, xmax = 100;
    $('#v-k').textContent = K; ctx.clearRect(0, 0, W, H);
    const X = x => 34 + (x - 2)/(xmax - 2)*(W - 44), Y = y => H - 18 - y/(xmax*1.1)*(H - 30);
    ejes(ctx, W, H, 34);
    ctx.strokeStyle = col('--dim'); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(X(2), Y(0));
    let acc = 0;
    for (const par of pp) { if (par[0] > xmax) break; ctx.lineTo(X(par[0]), Y(acc)); acc += par[1]; ctx.lineTo(X(par[0]), Y(acc)); }
    ctx.lineTo(X(xmax), Y(acc)); ctx.stroke();
    ctx.strokeStyle = col('--oro'); ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i <= 400; i++) { const x = 2.2 + (xmax - 2.2)*i/400, y = M.psiOndas(x, K, D.CEROS); i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y)); }
    ctx.stroke(); rotulos(ctx, W, H, 'psi(x)', 'x');
    $('#out-expl').textContent = 'K = ' + K + ' · ψ(100) aprox = ' + M.psiOndas(100, K, D.CEROS).toFixed(3) + ' · real = ' + M.psi(100, pp).toFixed(3);
  }
  function pintarGUE() {
    const c = $('#cv-gue'); if (!c) return;
    const ctx = c.getContext('2d'), W = c.width, H = c.height; ctx.clearRect(0, 0, W, H);
    const sp = M.espaciados(D.CEROS), nb = 22, anch = 2.2/nb, hist = new Array(nb).fill(0);
    sp.forEach(s => { const b = Math.floor(s/anch); if (b < nb) hist[b]++; });
    const dens = hist.map(v => v/sp.length/anch), X = s => 34 + s/2.2*(W - 44), Y = y => H - 18 - y*(H - 30);
    ejes(ctx, W, H, 34);
    ctx.fillStyle = 'rgba(167,139,250,.55)';
    dens.forEach((dv, i) => { ctx.fillRect(X(i*anch) + 1, Y(dv), anch/2.2*(W - 44) - 2, H - 18 - Y(dv)); });
    ctx.strokeStyle = col('--verde'); ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i <= 200; i++) { const s = 2.2*i/200; i ? ctx.lineTo(X(s), Y(M.wigner(s))) : ctx.moveTo(X(s), Y(M.wigner(s))); }
    ctx.stroke(); rotulos(ctx, W, H, 'p(s)', 's');
    const media = sp.reduce((a, b) => a + b, 0)/sp.length;
    $('#out-gue').textContent = 'n = ' + sp.length + ' · media = ' + media.toFixed(4) + ' · min = ' + Math.min.apply(null, sp).toFixed(3) + ' · max = ' + Math.max.apply(null, sp).toFixed(3);
  }
  function pintarLambda() {
    const t0 = +$('#r-t0').value, y02 = +$('#r-y0').value, cota = M.cotaLambda(t0, y02);
    $('#v-t0').textContent = t0.toFixed(5); $('#v-y0').textContent = y02.toFixed(5);
    $('#out-l').textContent = cota.toFixed(6);
    $('#bar-l').style.width = Math.max(2, Math.min(100, cota/0.5*100)) + '%';
    $('#est-l').textContent = global.RHI18n.t(M.validoLambda(t0, y02) ? 'l_ok' : 'l_bad', global.RHIdioma || 'es');
  }
  function lecturaMapa(ev) {
    const c = $('#cv-mapa'), r = c.getBoundingClientRect();
    const sr = vista.x0 + (ev.clientX - r.left)/r.width*(vista.x1 - vista.x0);
    const si = vista.y1 - (ev.clientY - r.top)/r.height*(vista.y1 - vista.y0);
    const z = M.zeta(sr, si);
    $('#out-mapa').textContent = 's = ' + sr.toFixed(3) + ' ' + (si < 0 ? '-' : '+') + ' ' + Math.abs(si).toFixed(3) + 'i · |ζ(s)| = ' + Math.hypot(z[0], z[1]).toFixed(6);
  }
  global.RHVisual = { VISTAS, pintarMapa, pintarZ, pintarPrimos, pintarExpl, pintarGUE, pintarLambda, lecturaMapa,
    setVista: v => { vista = v; }, getVista: () => vista };
})(typeof globalThis !== 'undefined' ? globalThis : this);
