function invertirMap(map) {
    const invertido = new Map();
    for (let [clave, valor] of map) {
        invertido.set(valor, clave);
    }
    return invertido;
}
const productos2 = new Map([
    ["Manzana", 2],
    ["Plátano", 3],
    ["Naranja", 4]
])
const invertido = invertirMap(productos2);
for (let [clave, valor] of invertido) {
    console.log(clave + " : " + valor);
}