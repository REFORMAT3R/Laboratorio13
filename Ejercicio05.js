function tieneDuplicados(arreglo4) {
    let verificar = new Set(arreglo4);
    return verificar.size != arreglo4.length;
}
console.log("Tiene duplicados?: " + tieneDuplicados([1, 2, 3, 4]));  
console.log("Tiene duplicados?: " + tieneDuplicados([1, 2, 2, 3, 4]));