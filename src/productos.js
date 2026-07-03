

let inventario = [];
let siguienteId = 1;



function agregarPrenda(nombre, categoria, origen, marca, precioCompra, precioVenta, cantidad) {
    const prenda = {
        id: siguienteId++,
        nombre,
        categoria,
        origen,
        marca,
        precioCompra,
        precioVenta,
        cantidad
    };

    inventario.push(prenda);
    console.log("\nPrenda agregada correctamente.");
}



function listarPrendas() {
    if (inventario.length === 0) {
        console.log("\nEl inventario está vacío.");
        return;
    }

    console.log("\n========== INVENTARIO DE PRENDAS ==========\n");

    inventario.forEach((prenda) => {
        mostrarPrenda(prenda);
    });
}



function mostrarPrenda(prenda) {
    const gananciaUnidad = prenda.precioVenta - prenda.precioCompra;
    const utilidadEsperada = gananciaUnidad * prenda.cantidad;

    console.log(`ID                : ${prenda.id}`);
    console.log(`Prenda            : ${prenda.nombre}`);
    console.log(`Categoría         : ${prenda.categoria}`);
    console.log(`Origen            : ${prenda.origen}`);
    console.log(`Marca             : ${prenda.marca}`);
    console.log(`Precio compra     : Bs ${prenda.precioCompra.toFixed(2)}`);
    console.log(`Precio venta      : Bs ${prenda.precioVenta.toFixed(2)}`);
    console.log(`Cantidad          : ${prenda.cantidad}`);
    console.log(`Ganancia unidad   : Bs ${gananciaUnidad.toFixed(2)}`);
    console.log(`Utilidad esperada : Bs ${utilidadEsperada.toFixed(2)}`);
    console.log("------------------------------------------");
}



function buscarPrenda(nombre) {
    return inventario.find((prenda) =>
        prenda.nombre.toLowerCase().includes(nombre.toLowerCase())
    );
}



function eliminarPrenda(id) {
    const indice = inventario.findIndex((prenda) => prenda.id === id);

    if (indice === -1) {
        console.log("\nPrenda no encontrada.");
        return false;
    }

    inventario.splice(indice, 1);
    console.log("\nPrenda eliminada correctamente.");
    return true;
}



function editarPrenda(id, nombre, categoria, origen, marca, precioCompra, precioVenta, cantidad) {
    const prenda = inventario.find((item) => item.id === id);

    if (!prenda) {
        console.log("\nPrenda no encontrada.");
        return false;
    }

    prenda.nombre = nombre;
    prenda.categoria = categoria;
    prenda.origen = origen;
    prenda.marca = marca;
    prenda.precioCompra = precioCompra;
    prenda.precioVenta = precioVenta;
    prenda.cantidad = cantidad;

    console.log("\nPrenda actualizada correctamente.");
    return true;
}



function calcularInversionTotal() {
    return inventario.reduce((total, prenda) => {
        return total + prenda.precioCompra * prenda.cantidad;
    }, 0);
}


function calcularValorVentaTotal() {
    return inventario.reduce((total, prenda) => {
        return total + prenda.precioVenta * prenda.cantidad;
    }, 0);
}



function calcularUtilidadEsperada() {
    return inventario.reduce((total, prenda) => {
        return total + (prenda.precioVenta - prenda.precioCompra) * prenda.cantidad;
    }, 0);
}



function prendaMayorGanancia() {
    if (inventario.length === 0) return null;

    return inventario.reduce((mayor, prenda) => {
        const gananciaMayor = mayor.precioVenta - mayor.precioCompra;
        const gananciaActual = prenda.precioVenta - prenda.precioCompra;

        return gananciaActual > gananciaMayor ? prenda : mayor;
    });
}


function prendaMenorGanancia() {
    if (inventario.length === 0) return null;

    return inventario.reduce((menor, prenda) => {
        const gananciaMenor = menor.precioVenta - menor.precioCompra;
        const gananciaActual = prenda.precioVenta - prenda.precioCompra;

        return gananciaActual < gananciaMenor ? prenda : menor;
    });
}



function stockTotal() {
    return inventario.reduce((total, prenda) => total + prenda.cantidad, 0);
}


function filtrarPorOrigen(origen) {
    return inventario.filter((prenda) =>
        prenda.origen.toLowerCase() === origen.toLowerCase()
    );
}



module.exports = {
    agregarPrenda,
    listarPrendas,
    mostrarPrenda,
    buscarPrenda,
    eliminarPrenda,
    editarPrenda,
    calcularInversionTotal,
    calcularValorVentaTotal,
    calcularUtilidadEsperada,
    prendaMayorGanancia,
    prendaMenorGanancia,
    stockTotal,
    filtrarPorOrigen
};