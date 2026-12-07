<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
# Módulo 9 · Producto de Euler

Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com>

## Matemática

Para Re s > 1: zeta(s) = suma n^(-s) = producto sobre primos de (1 - p^(-s))^(-1).
La identidad es la factorización única: cada n aparece exactamente una vez al expandir.

- En s = 1 el producto diverge: prueba de Euler (1737) de que hay infinitos primos.
- Tercer teorema de Mertens (1874): producto sobre p <= x de (1 - 1/p)^(-1) ~ e^gamma · ln x.

## Referencias

- Euler, L. (1737). *Variae observationes circa series infinitas*. Comm. Acad. Sci. Petropolitanae 9, 160-188.
- Mertens, F. (1874). *Ein Beitrag zur analytischen Zahlentheorie*. J. reine angew. Math. 78, 46-62.
- Riemann, B. (1859). Monatsber. Berliner Akad. (punto de partida del repo).

## Qué verifican los tests

Con los 2262 primos hasta 20000, el producto parcial queda por debajo de zeta(2) = pi^2/6
con error absoluto < 1e-4, y de zeta(3) con error < 1e-7; la convergencia es monótona.
En s = 1 el cociente con e^gamma · ln x queda dentro del 5 %.

## En el aula

1. s = 2, N = 1, 2, 5, 50, 300: ver la convergencia y el error relativo.
2. Bajar s hacia 1: la convergencia se vuelve lentísima. ¿Qué pasa exactamente en 1?
3. Relacionar el producto con la criba: cada factor borra los múltiplos de un primo.
