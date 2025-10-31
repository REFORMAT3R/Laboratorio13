const productos = new Map([
    ["manzana", 2.5],
    ["pan", 3.0],
    ["leche", 4.5],
    ["arroz", 6.0],
    ["pollo", 12.0]
]);
const listaCompras = ["manzana", "leche", "pollo", "pan"];
let total = 0;
for (let producto of listaCompras) {
    if (productos.has(producto)) {            
        total += productos.get(producto);    
    } else {
        console.log("Producto no encontrado: " + producto);
    }
}
console.log("Total a pagar: S/ " + total.toFixed(2));