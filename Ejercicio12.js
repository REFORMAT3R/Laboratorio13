function gestionarEmpleados(empleados) {
    let resultado = {};
    for (let emp of empleados) {
        let area = emp.area;
        if (!resultado[area]) {
            resultado[area] = { empleados: [], promedio: 0, total: 0, cantidad: 0 };
        }
        resultado[area].empleados.push(emp.nombre);
        resultado[area].total += emp.salario;
        resultado[area].cantidad++;
    }
    for (let area in resultado) {
        resultado[area].promedio = resultado[area].total / resultado[area].cantidad;
        delete resultado[area].total;
        delete resultado[area].cantidad;
    }

    return resultado;
}
const listaEmpleados = [
    { id: 1, nombre: "Juan", area: "Ventas", salario: 2400 },
    { id: 2, nombre: "Marta", area: "Ventas", salario: 2600 },
    { id: 3, nombre: "Luis", area: "TI", salario: 4000 },
    { id: 4, nombre: "Ana", area: "Recursos Humanos", salario: 3000 }
];
console.log(gestionarEmpleados(listaEmpleados));