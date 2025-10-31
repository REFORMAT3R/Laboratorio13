const auto = {
    marca: "Toyota",
    modelo: "Corolla",
    año: 2020,
    detalles: function() {
        console.log("Marca: " + this.marca);
        console.log("Modelo: " + this.modelo);
        console.log("Año: " + this.año);
    }
}
auto.detalles();