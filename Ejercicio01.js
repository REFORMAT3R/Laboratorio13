function doblarNumeros(...arreglo1) {
    let resultado = [];
    for(numero of arreglo1){
        resultado.push(numero * 2);
    }
    return resultado;
}
let arreglo1 = [2, 3, 4, 5, 6];
console.log("Arreglo duplicado: " + doblarNumeros(...arreglo1));