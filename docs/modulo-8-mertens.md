<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
# Módulo 8 · Criterio de Mertens

Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com>

## Matemática

- mu(n): 0 si n tiene un factor cuadrado; (-1)^k si n es producto de k primos distintos.
- M(x) = suma de mu(n) para n <= x.
- **RH ⟺ M(x) = O(x^(1/2+ε))** para todo ε > 0.
- La conjetura de Mertens (|M(x)| < sqrt(x)) es MÁS FUERTE que RH y es **falsa**.

## Fuente de la refutación

Odlyzko, A. M.; te Riele, H. J. J. (1985). *Disproof of the Mertens conjecture*.
J. reine angew. Math. 357, 138-160. DOI 10.1515/crll.1985.357.138.
No se conoce un contraejemplo explícito: la refutación es indirecta.

## Valores de contraste usados en los tests

M(10) = -1, M(100) = 1, M(1000) = 2, M(10000) = -23, M(100000) = -48.
Además la criba de mu se contrasta con una factorización independiente hasta n = 3000.

## En el aula

1. Con x = 100, pedir el valor de M(x) y contar a mano los mu(n) de 1 a 10.
2. Subir x y observar que la curva nunca abandona la banda... en este rango.
3. Pregunta clave: ¿por qué un patrón que aguanta hasta 20000 no demuestra nada?
4. Cerrar con la diferencia entre |M(x)| < sqrt(x) y M(x) = O(x^(1/2+ε)).
