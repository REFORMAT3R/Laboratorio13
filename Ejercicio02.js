function filtrarYTransformar(arreglo2) {
    const positivos = arreglo2.filter(num => num >= 0);
    const cuadrados = positivos.map (num => num ** 2);
    let suma = 0;
    for(let numero of cuadrados) {
        suma += numero;
    }
    return suma;
}
console.log(filtrarYTransformar([3, -2, 5, -1, 4]));