function contarPalabras(texto2) {
    const palabras = texto2.toLowerCase().split(" ");
    const contador = new Map();
    for (let palabra of palabras) {
        if (contador.has(palabra)) {
            contador.set(palabra, contador.get(palabra) + 1);
        } else {
            contador.set(palabra, 1); 
        }
    }
    return contador;
}
let texto2 = "Hola hola mundo mundo hola";
let resultado = contarPalabras(texto2);
for (let [palabra, cantidad] of resultado) {
    console.log(palabra + ": " + cantidad);
}