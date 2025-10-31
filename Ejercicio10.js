function contarLetras(texto) {
    let resultado = {};
    texto = texto.toLowerCase();
    for (let letra of texto) {
        if (letra >= 'a' && letra <= 'z') { 
            if (resultado[letra]) {
                resultado[letra]++;
            } else {
                resultado[letra] = 1;
            }
        }
    }
    return resultado;
}
console.log(contarLetras("Hola Mundo"));