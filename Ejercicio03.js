function reordenarPalabras(texto){
    let arreglo3 = texto.split(" ");
    const reordenado1 = arreglo3.map(cadena => cadena.toUpperCase()).sort();
    return reordenado1;
}
let texto = "Yo me llamo Jotar";
console.log(reordenarPalabras(texto));