let notas: Array<number> = [3.4, 5.0, 6.5, 7.0, 3.0];
let total: number = notas.length;


function promedio(notas: number []): number{
    let suma = 0;
    for (const nota of notas){
        suma = suma + nota;
    }
    return suma/notas.length;
}

function minimo(notas: number []): number {
    let menor = notas[0];
    for(const nota of notas){
        if (nota < menor){
            menor = nota;
        }
    }
    return menor;
}

function maximo(notas: number[]): number{
    let mayor = notas[0];
    for(const nota of notas){
        if (nota > mayor){
            mayor = nota;
        }
    }
    return mayor;
}

function contarAprobados(notas: number[]): number{
    let aprobados = 0;
    for(const nota of notas){
        if (nota >= 4.0){
            aprobados = aprobados + 1;
        }
    }
    return aprobados;
}

if(total === 0){
    console.log("No hay notas para analizar");
} else{
    let aprobados = contarAprobados(notas);
    let reprobados = total - aprobados;
    let porcentaje = (aprobados/total)*100;

    console.log("Cantidad de notas: " + total);
    console.log("Promedio: " + promedio(notas).toFixed(2) );
    console.log("Nota minima: " + minimo(notas).toFixed(1));
    console.log("Nota máxima: " + maximo(notas).toFixed(1));
    console.log("Aprobados: " + aprobados);
    console.log("Reprobados: " + reprobados);
    console.log("Porcentaje de aprobación: " + porcentaje.toFixed(1) + "%");
}
