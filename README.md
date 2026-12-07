<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
# La Conjetura de Riemann · laboratorio visual

[![CI](https://github.com/amurlaniakea/riemann-conjetura/actions/workflows/ci.yml/badge.svg)](https://github.com/amurlaniakea/riemann-conjetura/actions/workflows/ci.yml)
[![Pages](https://github.com/amurlaniakea/riemann-conjetura/actions/workflows/pages.yml/badge.svg)](https://github.com/amurlaniakea/riemann-conjetura/actions/workflows/pages.yml)
![License](https://img.shields.io/badge/license-AGPL--3.0--or--later-blue)

**Español** · [English](#english) · [Français](#français)

Demo: <https://amurlaniakea.github.io/riemann-conjetura/>

## Español

Repositorio docente sobre la Conjetura de Riemann: **HTML5 + CSS3 + JavaScript plano, cero dependencias**.
Todo se calcula en el navegador, sin CDN, sin rastreadores y sin build.

### Nueve experimentos

1. **Mapa de ζ** — coloración de dominio en la banda crítica y en el plano completo (ceros triviales y polo).
2. **Z(t) de Hardy** — los ceros se buscan por cambio de signo y bisección *en vivo*; se compara con la tabla de referencia.
3. **π(x) frente a li(x)** — con la banda de Schoenfeld √x·ln x/(8π).
4. **Fórmula explícita** — ψ(x) reconstruida con hasta 100 ondas, una por cero.
5. **Espaciados y GUE** — histograma normalizado frente a la conjetura de Wigner.
6. **Equivalentes elementales** — criterios de Robin y de Lagarias comprobables para cualquier n.
7. **Termómetro Λ** — calculadora del criterio de Polymath 15 para la constante de de Bruijn–Newman.
8. **Criterio de Mertens** — M(x), la banda sqrt(x) y la conjetura refutada en 1985.
9. **Producto de Euler** — los primos construyen zeta(s), con convergencia en vivo.

### Estado de la cuestión (7-dic-2026)

El 20-nov-2026 Levent Alpöge publicó una prueba de RH y GRH formalizada en Lean; el 21-nov la comunidad Lean
certificó enunciado y prueba, y el 4-dic el Clay Institute señaló que aún falta comprensión humana y revisión
por pares. Este repo **enseña la matemática clásica**, no verifica aquella prueba. Detalle y fuentes: `docs/fuentes.md`.

### Uso

```bash
cd ~/proyectos/riemann-conjetura
python3 -m http.server 8000
node --test tests/*.test.js
```

También abre `index.html` directamente: no necesita servidor.

### Estructura

```
index.html  css/estilo.css  js/{datos,matematicas,i18n,visual,app}.js
tests/{matematicas,integridad}.test.js  docs/{fuentes,docencia}.md
.github/workflows/{ci,pages}.yml  LICENSE  CITATION.cff
```

### Precisión

Euler–Maclaurin + ecuación funcional; Lanczos para logΓ. Contrastado con mpmath (25 dígitos):
error < 1e-12 en |t| ≤ 240. Los tests fijan esos límites.

## English

Teaching repository about the Riemann Hypothesis. **Plain HTML/CSS/JS, zero dependencies**, nine interactive
experiments: domain colouring of ζ, Hardy's Z(t) with live zero finding, π(x) vs li(x) with Schoenfeld's band,
the explicit formula built wave by wave, GUE spacings, Robin/Lagarias equivalents and the de Bruijn–Newman Λ
criterion. Trilingual UI (ES/EN/FR), dark theme by default with a light mode. Run `python3 -m http.server 8000`
or open `index.html`. Tests: `node --test tests/*.test.js` (Node 22+). See `docs/fuentes.md` for DOI-backed sources.

## Français

Dépôt pédagogique sur l'hypothèse de Riemann. **HTML/CSS/JS purs, zéro dépendance**, neuf expériences
interactives : coloration de domaine de ζ, fonction Z de Hardy avec recherche de zéros en direct, π(x) face à
li(x) avec la borne de Schoenfeld, la formule explicite onde par onde, espacements GUE, équivalents de
Robin/Lagarias et le critère Λ de de Bruijn–Newman. Interface trilingue, thème sombre par défaut et thème clair.
Ouvrez `index.html` ou lancez `python3 -m http.server 8000`. Tests : `node --test tests/*.test.js`.

## Contribuir / Contributing

Issues y PRs bienvenidos. Reglas: cero dependencias, cabecera SPDX en cada archivo, trilingüe y tests en verde.

## Licencia y autoría

AGPL-3.0-or-later. © Pedro Sordo Martínez · <amurlaniakea@gmail.com> · [@amurlaniakea](https://github.com/amurlaniakea) ·
[MagoPredator](https://dev.to/magopredator) · SPAIN

«Tecnósfera al servicio de la Biósfera.» — «La Paz Es El Camino.»
