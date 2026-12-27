# Ejercicio 1: Estadísticas de notas

**Nivel 1 de 5** · Aprendizaje esperado: tipos de datos, variables y operaciones.

## Enunciado

Una profesora guarda las notas finales de su curso en una lista. Las notas van de **1.0 a 7.0** y se aprueba con **4.0 o más**.

Escribe un programa en TypeScript que reciba la lista de notas y muestre un resumen con:

1. La cantidad de notas.
2. El promedio del curso.
3. La nota mínima.
4. La nota máxima.
5. La cantidad de aprobados y de reprobados.
6. El porcentaje de aprobación.

Si la lista está vacía, el programa debe avisarlo en vez de calcular.

## Conocimientos previos

- Declarar variables con `const` y `let`.
- El tipo `number` y los arreglos (`number[]`).
- Escribir funciones con tipos en los parámetros y en el retorno.
- Recorrer un arreglo con `for...of`.
- Condicionales `if/else` y operadores de comparación.
- Mostrar datos con `console.log` y dar formato a un número con `toFixed`.

Todo esto aparece en el [Ejemplo 1](../Ejemplo1/README.md) del repositorio.

## Requerimientos funcionales

1. Las notas se definen en el propio programa, en una variable de tipo `number[]`.
2. Cada cálculo (promedio, mínima, máxima y cantidad de aprobados) debe estar en **una función propia**, con los tipos declarados en sus parámetros y en su retorno.
3. El programa principal llama a esas funciones y muestra el resumen con el formato indicado más abajo.
4. Una nota es **aprobatoria** si es mayor o igual a 4.0.
5. Si la lista está vacía, se muestra únicamente `No hay notas para analizar.`.

## Restricciones

- Calcula el promedio, la nota mínima y la nota máxima **con ciclos**. No uses `Math.min`, `Math.max` ni `reduce`.
- Puedes suponer que todas las notas están entre 1.0 y 7.0.
- Todo el código va en un solo archivo, `ejercicio1.ts`.

## Datos de entrada y resultados esperados

**Entrada:** un arreglo de números con las notas, por ejemplo `[5.5, 4.0, 3.2, 6.8, 7.0, 2.5]`.

**Salida:** exactamente con este formato, que es el que usan los casos de prueba:

```
Cantidad de notas: <n>
Promedio: <promedio con 2 decimales>
Nota mínima: <nota con 1 decimal>
Nota máxima: <nota con 1 decimal>
Aprobados: <cantidad>
Reprobados: <cantidad>
Porcentaje de aprobación: <porcentaje con 1 decimal>%
```

## Casos de prueba

| N.º | Entrada | Salida esperada |
| --- | --- | --- |
| 1 | `[5.5, 4.0, 3.2, 6.8, 7.0, 2.5]` | Cantidad de notas: 6<br>Promedio: 4.83<br>Nota mínima: 2.5<br>Nota máxima: 7.0<br>Aprobados: 4<br>Reprobados: 2<br>Porcentaje de aprobación: 66.7% |
| 2 | `[7.0, 7.0, 7.0]` | Cantidad de notas: 3<br>Promedio: 7.00<br>Nota mínima: 7.0<br>Nota máxima: 7.0<br>Aprobados: 3<br>Reprobados: 0<br>Porcentaje de aprobación: 100.0% |
| 3 | `[3.9, 2.0, 1.0, 3.5]` | Cantidad de notas: 4<br>Promedio: 2.60<br>Nota mínima: 1.0<br>Nota máxima: 3.9<br>Aprobados: 0<br>Reprobados: 4<br>Porcentaje de aprobación: 0.0% |
| 4 | `[4.0]` (caso borde: justo en el límite) | Cantidad de notas: 1<br>Promedio: 4.00<br>Nota mínima: 4.0<br>Nota máxima: 4.0<br>Aprobados: 1<br>Reprobados: 0<br>Porcentaje de aprobación: 100.0% |
| 5 | `[]` (lista vacía) | No hay notas para analizar. |

## Pistas

- Parte por el [Ejemplo 1](../Ejemplo1/estadisticas.ts): el promedio se calcula igual (acumular la suma y dividir por la cantidad).
- Para la mínima, parte suponiendo que la **primera nota** es la menor, y recorre el resto: cada vez que encuentres una más pequeña, reemplázala. La máxima es el mismo patrón al revés.
- Para contar aprobados, usa una variable contador que parte en 0 y sube en 1 cada vez que una nota cumple la condición.
- Los reprobados son el total menos los aprobados; no necesitas otro ciclo.
- `numero.toFixed(2)` entrega el número como texto con 2 decimales (`4.8333` pasa a `'4.83'`).
- El porcentaje es `aprobados / total * 100`.
- Comprueba la lista vacía **antes** de llamar a las funciones: con una lista vacía, `minima` y `maxima` no tienen primera nota de la cual partir.
- Firmas sugeridas: `promedio(notas: number[]): number`, `minima(notas: number[]): number`, `maxima(notas: number[]): number` y `contarAprobados(notas: number[]): number`.

## Solución de referencia (pseudocódigo)

```
FUNCIÓN promedio(notas) → número
    suma ← 0
    PARA CADA nota EN notas HACER
        suma ← suma + nota
    FIN PARA
    RETORNAR suma / cantidad(notas)
FIN FUNCIÓN

FUNCIÓN minima(notas) → número
    menor ← notas[0]
    PARA CADA nota EN notas HACER
        SI nota < menor ENTONCES
            menor ← nota
        FIN SI
    FIN PARA
    RETORNAR menor
FIN FUNCIÓN

FUNCIÓN maxima(notas) → número
    mayor ← notas[0]
    PARA CADA nota EN notas HACER
        SI nota > mayor ENTONCES
            mayor ← nota
        FIN SI
    FIN PARA
    RETORNAR mayor
FIN FUNCIÓN

FUNCIÓN contarAprobados(notas) → entero
    aprobados ← 0
    PARA CADA nota EN notas HACER
        SI nota >= 4.0 ENTONCES
            aprobados ← aprobados + 1
        FIN SI
    FIN PARA
    RETORNAR aprobados
FIN FUNCIÓN

PROGRAMA PRINCIPAL
    notas ← lista de notas
    total ← cantidad(notas)

    SI total = 0 ENTONCES
        MOSTRAR "No hay notas para analizar."
    SINO
        aprobados ← contarAprobados(notas)
        reprobados ← total - aprobados
        porcentaje ← aprobados / total * 100

        MOSTRAR "Cantidad de notas: " + total
        MOSTRAR "Promedio: " + promedio(notas) con 2 decimales
        MOSTRAR "Nota mínima: " + minima(notas) con 1 decimal
        MOSTRAR "Nota máxima: " + maxima(notas) con 1 decimal
        MOSTRAR "Aprobados: " + aprobados
        MOSTRAR "Reprobados: " + reprobados
        MOSTRAR "Porcentaje de aprobación: " + porcentaje con 1 decimal + "%"
    FIN SI
FIN PROGRAMA
```

## Cómo ejecutar tu solución

Desde la raíz del repositorio (requisitos en el [README principal](../README.md)):

```bash
node Ejercicio1/ejercicio1.ts
```

Prueba cada caso cambiando la lista de notas y compara con la tabla.

## Desafío opcional

Si terminaste, haz que el programa **ignore las notas fuera del rango 1.0 a 7.0** y muestre cuántas descartó. Los ejercicios siguientes reutilizan estas funciones con datos más complejos.
