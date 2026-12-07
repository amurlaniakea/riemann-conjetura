<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
# Fuentes verificables y estado de la cuestión

Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com> · actualizado 2026-12-07.

## Clásicos (con DOI cuando existe)

| Año | Obra | DOI |
|---|---|---|
| 1859 | Riemann, *Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse*, Monatsber. Berliner Akad. | — |
| 1901 | von Koch, Acta Math. 24, 159-182 | 10.1007/BF02403071 |
| 1914 | Hardy, C. R. Acad. Sci. 158, 1012-1014 | — |
| 1942 | Selberg, Skr. Norske Vid. Akad. Oslo I(10), 1-59 | — |
| 1973 | Montgomery, Proc. Symp. Pure Math. 24, 181-193 | 10.1090/pspum/024/9944 |
| 1974 | Levinson, Adv. Math. 13, 383-436 (κ > 1/3) | 10.1016/0001-8708(74)90074-7 |
| 1976 | Schoenfeld, Math. Comp. 30, 337-360 (cota explícita) | 10.1090/S0025-5718-1976-0457374-X |
| 1984 | Robin, J. Math. Pures Appl. 63, 187-213 | — |
| 1987 | Odlyzko, Math. Comp. 48, 273-308 (espaciados, GUE) | 10.1090/S0025-5718-1987-0866115-0 |
| 1989 | Conrey, J. reine angew. Math. 399, 1-26 (κ > 2/5) | 10.1515/crll.1989.399.1 |
| 2002 | Lagarias, Amer. Math. Monthly 109, 534-543 | 10.1080/00029890.2002.11919883 |
| 2011 | Bui, Conrey, Young, Acta Arith. 150, 35-64 (κ > 41%) | 10.4064/aa150-1-3 |
| 2019 | Polymath 15, Res. Math. Sci. 6:31 (Λ ≤ 0.22) | 10.1007/s40687-019-0193-1 |
| 2020 | Pratt, Robles, Zaharescu, Zeindler, Res. Math. Sci. 7:2 (κ > 5/12) | 10.1007/s40687-019-0199-8 |
| 2020 | Rodgers, Tao, Forum Math. Pi 8, e6 (Λ ≥ 0) | 10.1017/fmp.2020.6 |
| 2021 | Platt, Trudgian, Bull. LMS 53, 792-797 (verificación hasta 3·10^12) | 10.1112/blms.12460 |

## Novedades de 2026 (fechadas y con estado de revisión)

- **2026-08-13** · Alpöge & Furman, *More than two thirds of the zeta zeros are simple and on the critical line*,
  arXiv:2608.13637, DOI 10.48550/arXiv.2608.13637. Preprint con formalización Lean.
- **2026-10-16** · Cobeli & Zaharescu, *More than 8/9 zeros ... are simple or on the critical line*,
  arXiv:2610.23467, DOI 10.48550/arXiv.2610.23467. Preprint.
- **2026-11-20** · Alpöge publica una prueba de RH y de GRH para funciones L de Dirichlet formalizada en Lean
  (~17,4 M líneas; versiones reducidas de 300 k y 76 k el 25-nov).
  Fuente primaria: <https://leanprover-community.github.io/blog/posts/riemann-hypothesis/>
- **2026-11-21** · Lean FRO + Mathlib Initiative: «full confidence», cuatro criterios satisfechos
  (enunciado = Mathlib, compilación, comparación con `comparator`/`con-leche`, kernel y checkers independientes).
- **2026-11-20** · Castelvecchi, Nature 660, 13-14, DOI 10.1038/d41586-026-03812-7: anuncio y preprint rival
  humano de Alessandro Masullo presentado por Ravi Vakil.
- **2026-12-04** · Clay Mathematics Institute, *Millennium Prize Problems Update*: «momento de enorme significado
  histórico», sin concesión del premio; los principios de corrección y aceptación amplia siguen vigentes.
  <https://www.claymath.org/news/millennium-prize-problems-update/>

**Criterio editorial del repo:** se distingue siempre entre (a) teorema publicado y revisado,
(b) preprint, (c) prueba verificada formalmente pero pendiente de comprensión y revisión humana.

## Datos numéricos del repo

Los 100 ceros de `js/datos.js` se obtuvieron con mpmath (25 dígitos) y se contrastaron con las tablas de
Odlyzko. Los tests recalculan los ceros con el núcleo del navegador y exigen desvío < 1e-9.
