// SPDX-License-Identifier: AGPL-3.0-or-later
// Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com> · GitHub: amurlaniakea
// https://github.com/amurlaniakea/riemann-conjetura
/* Diccionario trilingüe. Orden fijo [es, en, fr]. Clave = atributo data-i18n. */
(function (global) {
  'use strict';
  const IDIOMAS = ['es', 'en', 'fr'];
  const D = {
    tit: ["La Conjetura de Riemann", "The Riemann Hypothesis", "L'hypothèse de Riemann"],
    sub: ["Laboratorio visual · cero dependencias", "Visual laboratory · zero dependencies", "Laboratoire visuel · zéro dépendance"],
    idioma: ["Idioma", "Language", "Langue"],
    tema: ["Tema claro / oscuro", "Light / dark theme", "Thème clair / sombre"],
    codigo: ["Código fuente", "Source code", "Code source"],
    enun_t: ["El enunciado", "The statement", "L'énoncé"],
    enun_1: ["Todos los ceros no triviales de ζ(s) tienen parte real exactamente 1/2.", "Every non-trivial zero of ζ(s) has real part exactly 1/2.", "Tous les zéros non triviaux de ζ(s) ont une partie réelle exactement égale à 1/2."],
    enun_2: ["Riemann lo escribió en 1859 y lo llamó «muy probable». Cada cero controla una onda del error al contar primos: si todos están en la línea, los primos son lo más regulares posible.", "Riemann wrote it in 1859 and called it 'very probable'. Each zero controls one wave of the prime-counting error: if all lie on the line, primes are as regular as possible.", "Riemann l'écrivit en 1859 et le jugea « très probable ». Chaque zéro contrôle une onde de l'erreur du comptage des premiers : s'ils sont tous sur la droite, les premiers sont aussi réguliers que possible."],
    av_t: ["Estado de la cuestión · 7 de diciembre de 2026", "State of the art · 7 December 2026", "État de la question · 7 décembre 2026"],
    av_1: ["20-nov-2026: Levent Alpöge publicó una prueba de RH y de GRH para funciones L de Dirichlet, formalizada en Lean (~17,4 M de líneas), desarrollada con el modelo Claude.", "20 Nov 2026: Levent Alpöge released a proof of RH and GRH for Dirichlet L-functions, formalised in Lean (~17.4 M lines), developed with the Claude model.", "20 nov. 2026 : Levent Alpöge a publié une preuve de RH et GRH pour les fonctions L de Dirichlet, formalisée en Lean (~17,4 M de lignes), développée avec le modèle Claude."],
    av_2: ["21-nov: Lean FRO y Mathlib Initiative certificaron enunciado y prueba. 4-dic: el Clay Institute habló de «enorme significado histórico» pero no concedió el premio: faltan comprensión humana y revisión por pares.", "21 Nov: the Lean FRO and Mathlib Initiative certified statement and proof. 4 Dec: the Clay Institute called it of 'enormous historic significance' but awarded no prize: human understanding and peer review are pending.", "21 nov. : le Lean FRO et la Mathlib Initiative ont certifié l'énoncé et la preuve. 4 déc. : le Clay Institute a parlé d'une « importance historique immense » sans décerner le prix : compréhension humaine et relecture par les pairs restent à faire."],
    av_3: ["Este repo enseña la matemática clásica y el estado del arte con fuentes verificables. No verifica ni reproduce aquella prueba.", "This repo teaches the classical mathematics and the state of the art with verifiable sources. It does not verify or reproduce that proof.", "Ce dépôt enseigne les mathématiques classiques et l'état de l'art avec des sources vérifiables. Il ne vérifie ni ne reproduit cette preuve."],
    m_t: ["1 · El mapa de ζ", "1 · The map of ζ", "1 · La carte de ζ"],
    m_d: ["Color = argumento; brillo = módulo. Un cero es donde convergen todos los colores. Pasa el ratón para leer valores.", "Colour = argument; brightness = modulus. A zero is where all colours converge. Hover to read values.", "Couleur = argument ; luminosité = module. Un zéro est là où convergent toutes les couleurs. Survolez pour lire les valeurs."],
    m_banda: ["Banda crítica", "Critical strip", "Bande critique"],
    m_plano: ["Plano completo", "Whole plane", "Plan complet"],
    z_t: ["2 · Z(t) sobre la línea crítica", "2 · Z(t) on the critical line", "2 · Z(t) sur la droite critique"],
    z_d: ["Z(t) es real y cada cambio de signo es un cero en la línea. Hardy (1914) probó que hay infinitos; aquí los calculamos en tu navegador.", "Z(t) is real and each sign change is a zero on the line. Hardy (1914) proved there are infinitely many; here we compute them in your browser.", "Z(t) est réelle et chaque changement de signe est un zéro sur la droite. Hardy (1914) en a prouvé une infinité ; ici nous les calculons dans votre navigateur."],
    z_h: ["Altura máxima t =", "Maximum height t =", "Hauteur maximale t ="],
    z_c: ["Ceros en la línea:", "Zeros on the line:", "Zéros sur la droite :"],
    z_err: ["desvío máx. vs. referencia:", "max deviation vs. reference:", "écart max. vs. référence :"],
    p_t: ["3 · Primos: π(x) frente a li(x)", "3 · Primes: π(x) versus li(x)", "3 · Premiers : π(x) face à li(x)"],
    p_d: ["La escalera cuenta primos; la curva es li(x). La banda es la cota de Schoenfeld √x·ln x/(8π), válida bajo RH para x ≥ 2657.", "The staircase counts primes; the curve is li(x). The band is Schoenfeld's bound √x·ln x/(8π), valid under RH for x ≥ 2657.", "L'escalier compte les premiers ; la courbe est li(x). La bande est la borne de Schoenfeld √x·ln x/(8π), valable sous RH pour x ≥ 2657."],
    p_x: ["x máxima =", "maximum x =", "x maximal ="],
    e_t: ["4 · Fórmula explícita: primos hechos de ondas", "4 · Explicit formula: primes made of waves", "4 · Formule explicite : des premiers faits d'ondes"],
    e_d: ["ψ(x) cuenta potencias de primos. Riemann la reconstruye como x menos una onda por cero, de amplitud √x. Sube las ondas.", "ψ(x) counts prime powers. Riemann rebuilds it as x minus one wave per zero, of amplitude √x. Add waves.", "ψ(x) compte les puissances de premiers. Riemann la reconstruit comme x moins une onde par zéro, d'amplitude √x. Ajoutez des ondes."],
    e_k: ["Ondas (ceros usados) =", "Waves (zeros used) =", "Ondes (zéros utilisés) ="],
    g_t: ["5 · Espaciados de los ceros y GUE", "5 · Zero spacings and GUE", "5 · Espacements des zéros et GUE"],
    g_d: ["Espaciados normalizados de los 100 primeros ceros frente a la conjetura de Wigner (GUE): los ceros se repelen. Montgomery 1973, Odlyzko 1987.", "Normalised spacings of the first 100 zeros against the Wigner surmise (GUE): zeros repel. Montgomery 1973, Odlyzko 1987.", "Espacements normalisés des 100 premiers zéros face à la conjecture de Wigner (GUE) : les zéros se repoussent. Montgomery 1973, Odlyzko 1987."],
    r_t: ["6 · Equivalentes elementales", "6 · Elementary equivalents", "6 · Équivalents élémentaires"],
    r_d: ["Robin (1984): RH ⟺ σ(n) < e^γ·n·ln ln n para n > 5040. Lagarias (2002): RH ⟺ σ(n) ≤ H_n + e^{H_n}·ln H_n para n ≥ 1.", "Robin (1984): RH ⟺ σ(n) < e^γ·n·ln ln n for n > 5040. Lagarias (2002): RH ⟺ σ(n) ≤ H_n + e^{H_n}·ln H_n for n ≥ 1.", "Robin (1984) : RH ⟺ σ(n) < e^γ·n·ln ln n pour n > 5040. Lagarias (2002) : RH ⟺ σ(n) ≤ H_n + e^{H_n}·ln H_n pour n ≥ 1."],
    r_b: ["Comprobar", "Check", "Vérifier"],
    r_nota: ["Solo se conocen 26 excepciones a Robin, la mayor 5040. Una excepción mayor refutaría RH.", "Only 26 exceptions to Robin are known, the largest 5040. A larger one would refute RH.", "On ne connaît que 26 exceptions à Robin, la plus grande 5040. Une plus grande réfuterait RH."],
    r_sup: ["por encima del umbral (excepción conocida)", "above the threshold (known exception)", "au-dessus du seuil (exception connue)"],
    r_inf: ["por debajo del umbral: coherente con RH", "below the threshold: consistent with RH", "sous le seuil : compatible avec RH"],
    l_t: ["7 · El termómetro Λ (de Bruijn–Newman)", "7 · The Λ thermometer (de Bruijn–Newman)", "7 · Le thermomètre Λ (de Bruijn–Newman)"],
    l_d: ["RH ⟺ Λ ≤ 0 y Rodgers–Tao probaron Λ ≥ 0. El criterio de Polymath 15 da Λ ≤ t₀ + y₀²/2 si se certifican tres comprobaciones finitas.", "RH ⟺ Λ ≤ 0 and Rodgers–Tao proved Λ ≥ 0. The Polymath 15 criterion gives Λ ≤ t₀ + y₀²/2 once three finite checks are certified.", "RH ⟺ Λ ≤ 0 et Rodgers–Tao ont prouvé Λ ≥ 0. Le critère de Polymath 15 donne Λ ≤ t₀ + y₀²/2 si trois vérifications finies sont certifiées."],
    l_t0: ["tiempo final t₀ =", "final time t₀ =", "temps final t₀ ="],
    l_y0: ["altura² y₀² =", "height² y₀² =", "hauteur² y₀² ="],
    l_cota: ["cota Λ ≤", "bound Λ ≤", "borne Λ ≤"],
    l_ok: ["fila admisible (y₀² + 2t₀ < 1)", "admissible row (y₀² + 2t₀ < 1)", "ligne admissible (y₀² + 2t₀ < 1)"],
    l_bad: ["fila no admisible: el criterio no aplica", "inadmissible row: criterion does not apply", "ligne non admissible : le critère ne s'applique pas"],
    l_nota: ["Cotas publicadas: Λ ≤ 1/2 (1950) · Λ ≤ 0.22 (2019) · Λ ≤ 0.2 (2021). Calculadora del criterio, no una prueba.", "Published bounds: Λ ≤ 1/2 (1950) · Λ ≤ 0.22 (2019) · Λ ≤ 0.2 (2021). A calculator of the criterion, not a proof.", "Bornes publiées : Λ ≤ 1/2 (1950) · Λ ≤ 0.22 (2019) · Λ ≤ 0.2 (2021). Calculatrice du critère, pas une preuve."],
    cron_t: ["Cronología", "Timeline", "Chronologie"],
    fue_t: ["Fuentes verificables (DOI)", "Verifiable sources (DOI)", "Sources vérifiables (DOI)"],
    pie_hecho: ["HTML, CSS y JavaScript planos. Sin CDN, sin rastreadores, sin dependencias.", "Plain HTML, CSS and JavaScript. No CDN, no trackers, no dependencies.", "HTML, CSS et JavaScript purs. Sans CDN, sans traqueurs, sans dépendances."]
  };
  const CRON = [
    ['1859', 'Riemann plantea la conjetura', 'Riemann states the conjecture', 'Riemann énonce la conjecture'],
    ['1896', 'Teorema de los números primos', 'Prime number theorem', 'Théorème des nombres premiers'],
    ['1914', 'Hardy: infinitos ceros en la línea', 'Hardy: infinitely many zeros on the line', 'Hardy : une infinité de zéros sur la droite'],
    ['1942', 'Selberg: proporción positiva', 'Selberg: positive proportion', 'Selberg : proportion positive'],
    ['1974', 'Levinson: más de 1/3', 'Levinson: more than 1/3', 'Levinson : plus de 1/3'],
    ['1989', 'Conrey: más de 2/5', 'Conrey: more than 2/5', 'Conrey : plus de 2/5'],
    ['2000', 'Problema del Milenio (Clay)', 'Clay Millennium Problem', 'Problème du millénaire (Clay)'],
    ['2019', 'Polymath 15: Λ ≤ 0.22', 'Polymath 15: Λ ≤ 0.22', 'Polymath 15 : Λ ≤ 0.22'],
    ['2020', 'Rodgers-Tao: Λ ≥ 0 · PRZZ: 5/12', 'Rodgers-Tao: Λ ≥ 0 · PRZZ: 5/12', 'Rodgers-Tao : Λ ≥ 0 · PRZZ : 5/12'],
    ['2021', 'Verificado hasta altura 3·10^12', 'Verified up to height 3·10^12', 'Vérifié jusquà la hauteur 3·10^12'],
    ['2026-08', 'Alpöge-Furman: más de 2/3', 'Alpöge-Furman: more than 2/3', 'Alpöge-Furman : plus de 2/3'],
    ['2026-11', 'Prueba formal en Lean de RH y GRH', 'Formal Lean proof of RH and GRH', 'Preuve formelle en Lean de RH et GRH']
  ];
  const indice = l => { const i = IDIOMAS.indexOf(l); return i < 0 ? 0 : i; };
  const API = { IDIOMAS, D, CRON, indice, t: (clave, lang) => (D[clave] ? D[clave][indice(lang)] : clave) };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else global.RHI18n = API;
})(typeof globalThis !== 'undefined' ? globalThis : this);
