// SPDX-License-Identifier: AGPL-3.0-or-later
// Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com> · GitHub: amurlaniakea
// https://github.com/amurlaniakea/riemann-conjetura
/* Arranque, idioma, tema y eventos. RH_INI permite preajustar idioma/tema al incrustar. */
(function (global) {
  'use strict';
  const M = global.RHMat, D = global.RHDatos, I = global.RHI18n, V = global.RHVisual;
  const $ = s => document.querySelector(s);
  const PRIMOS = M.criba(20000), PP = M.potenciasPrimas(PRIMOS, 200);
  let lang = 'es', errMax = 0;
  function guardar(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* file:// o modo privado */ } }
  function leer(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function calcularError() {
    const c = M.cerosHasta(D.ALTURA_MAX); let e = 0;
    for (let i = 0; i < D.CEROS.length && i < c.length; i++) e = Math.max(e, Math.abs(c[i] - D.CEROS[i]));
    return e;
  }
  function cron() {
    const o = $('#cron'); o.textContent = '';
    I.CRON.forEach(f => {
      const li = document.createElement('li'), s = document.createElement('span'), d = document.createElement('div');
      s.textContent = f[0]; d.textContent = f[I.indice(lang) + 1]; li.appendChild(s); li.appendChild(d); o.appendChild(li);
    });
  }
  function traducir() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(e => { e.textContent = I.t(e.getAttribute('data-i18n'), lang); });
    document.title = I.t('tit', lang) + ' · laboratorio visual';
    cron();
  }
  function robin() {
    const n = Math.max(1, Math.min(1000000, Math.floor(+$('#in-n').value || 1)));
    const r = M.robin(n), l = M.lagarias(n);
    let txt = 'σ(' + n + ') = ' + r.sigma;
    if (n > 2) txt += ' · σ/(n·ln ln n) = ' + r.ratio.toFixed(6) + ' · e^γ = ' + r.umbral.toFixed(6) + ' → ' + I.t(r.ratio > r.umbral ? 'r_sup' : 'r_inf', lang);
    txt += ' · Lagarias: ' + (l.cumple ? 'OK' : 'FALLO');
    $('#out-robin').textContent = txt;
  }
  function repintar() { V.pintarMapa(); V.pintarZ(errMax); V.pintarPrimos(PRIMOS); V.pintarExpl(PP); V.pintarGUE(); V.pintarLambda(); robin(); }
  function setLang(l) { lang = I.IDIOMAS.indexOf(l) >= 0 ? l : 'es'; global.RHIdioma = lang; $('#idioma').value = lang; guardar('rh-lang', lang); traducir(); repintar(); }
  function setTema(t) { const v = t === 'claro' ? 'claro' : 'oscuro'; document.documentElement.setAttribute('data-theme', v); guardar('rh-tema', v); repintar(); }
  function eventos() {
    $('#idioma').addEventListener('change', e => setLang(e.target.value));
    $('#tema').addEventListener('click', () => setTema(document.documentElement.getAttribute('data-theme') === 'oscuro' ? 'claro' : 'oscuro'));
    $('#v-banda').addEventListener('click', () => { V.setVista(V.VISTAS.banda); $('#v-banda').classList.add('act'); $('#v-plano').classList.remove('act'); V.pintarMapa(); });
    $('#v-plano').addEventListener('click', () => { V.setVista(V.VISTAS.plano); $('#v-plano').classList.add('act'); $('#v-banda').classList.remove('act'); V.pintarMapa(); });
    $('#cv-mapa').addEventListener('mousemove', V.lecturaMapa);
    $('#r-altura').addEventListener('input', () => V.pintarZ(errMax));
    $('#r-xmax').addEventListener('input', () => V.pintarPrimos(PRIMOS));
    $('#r-k').addEventListener('input', () => V.pintarExpl(PP));
    $('#r-t0').addEventListener('input', V.pintarLambda);
    $('#r-y0').addEventListener('input', V.pintarLambda);
    $('#b-n').addEventListener('click', robin);
    $('#in-n').addEventListener('change', robin);
  }
  function iniciar() {
    const ini = global.RH_INI || {};
    const tema = ini.tema || leer('rh-tema') || 'oscuro';
    document.documentElement.setAttribute('data-theme', tema === 'claro' ? 'claro' : 'oscuro');
    errMax = calcularError();
    eventos();
    setLang(ini.lang || leer('rh-lang') || 'es');
  }
  global.RHApp = { setLang, setTema, repintar, errorMax: () => errMax };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})(typeof globalThis !== 'undefined' ? globalThis : this);
