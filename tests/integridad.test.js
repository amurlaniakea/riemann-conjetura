// SPDX-License-Identifier: AGPL-3.0-or-later
// Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com> · GitHub: amurlaniakea
// https://github.com/amurlaniakea/riemann-conjetura
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const RAIZ = path.join(__dirname, '..');
const I = require('../js/i18n.js');
function listar(dir, acc) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === '.git' || e.name === 'node_modules') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) listar(p, acc); else acc.push(p);
  }
  return acc;
}
const TODOS = listar(RAIZ, []);
const rel = p => path.relative(RAIZ, p).split(path.sep).join('/');
test('SPDX en todos los archivos de codigo y documentacion', () => {
  const ext = ['.js', '.css', '.html', '.yml', '.md', '.cff'];
  for (const p of TODOS) {
    if (!ext.includes(path.extname(p))) continue;
    assert.ok(fs.readFileSync(p, 'utf8').includes('SPDX-License-Identifier: AGPL-3.0-or-later'), 'falta SPDX en ' + rel(p));
  }
});
test('autoria en los modulos JS', () => {
  for (const p of TODOS.filter(x => x.endsWith('.js'))) {
    const t = fs.readFileSync(p, 'utf8');
    assert.ok(t.includes('Pedro Sordo Martínez'), 'falta autor en ' + rel(p));
    assert.ok(t.includes('amurlaniakea@gmail.com'), 'falta correo en ' + rel(p));
  }
});
test('LICENSE completa y ficheros raiz', () => {
  const lic = fs.readFileSync(path.join(RAIZ, 'LICENSE'), 'utf8');
  assert.ok(lic.includes('GNU AFFERO GENERAL PUBLIC LICENSE'));
  assert.ok(lic.length > 30000, 'LICENSE debe ser el texto completo');
  for (const f of ['README.md', 'CITATION.cff', 'index.html', '.gitignore', '.nojekyll',
    '.github/workflows/pages.yml', '.github/workflows/ci.yml', 'docs/fuentes.md', 'docs/docencia.md'])
    assert.ok(fs.existsSync(path.join(RAIZ, f)), 'falta ' + f);
});
test('trilingue: claves completas ES/EN/FR', () => {
  assert.deepEqual(I.IDIOMAS, ['es', 'en', 'fr']);
  const claves = Object.keys(I.D);
  assert.ok(claves.length >= 40, 'diccionario corto');
  for (const k of claves) {
    assert.equal(I.D[k].length, 3, 'clave ' + k);
    I.D[k].forEach((s, i) => assert.ok(typeof s === 'string' && s.trim().length > 0, k + ' idioma ' + i));
  }
  I.CRON.forEach(f => assert.equal(f.length, 4));
});
test('todo data-i18n del HTML existe en el diccionario', () => {
  const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
  const usadas = [...html.matchAll(/data-i18n="([^"]+)"/g)].map(m => m[1]);
  assert.ok(usadas.length > 30);
  usadas.forEach(k => assert.ok(I.D[k], 'clave huerfana: ' + k));
  ['l_ok', 'l_bad', 'r_sup', 'r_inf'].forEach(k => assert.ok(I.D[k]));
});
test('cero dependencias externas y firma del pie', () => {
  const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
  assert.ok(!/<script[^>]+src="http/i.test(html), 'script remoto');
  assert.ok(!/<link[^>]+href="http/i.test(html), 'estilo remoto');
  assert.ok(!/@import/.test(fs.readFileSync(path.join(RAIZ, 'css/estilo.css'), 'utf8')));
  assert.ok(html.includes('https://dev.to/magopredator'));
  assert.ok(html.includes('MagoPredator') && html.includes('SPAIN'));
  assert.ok(html.includes('Tecnósfera al servicio de la Biósfera'));
  assert.ok(html.includes('data-theme="oscuro"'));
  assert.ok(html.includes('https://github.com/amurlaniakea/riemann-conjetura'));
});
test('README trilingue y sin dependencias npm', () => {
  const r = fs.readFileSync(path.join(RAIZ, 'README.md'), 'utf8');
  ['Español', 'English', 'Français'].forEach(s => assert.ok(r.includes(s), 'falta ' + s));
  assert.ok(r.includes('node --test tests/*.test.js'));
  assert.ok(!fs.existsSync(path.join(RAIZ, 'package.json')), 'el repo no debe necesitar npm');
});
