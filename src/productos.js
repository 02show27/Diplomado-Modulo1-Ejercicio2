// ================================================
// IMPORT FASHION INVENTORY SYSTEM v2.0
// Módulo 1 - Ejercicio 2
// Archivo: productos.js
//
// Evolución del Gestor de Inventario de clase.
//
// En clase:
// producto = { id, nombre, precio, stock }
//
// Proyecto final:
// prenda = {
//     id,
//     nombre,
//     categoria,
//     origen,
//     marca,
//     precioCompra,
//     precioVenta,
//     cantidad
// }
// ============================================

// ============================================
// ARRAY DE OBJETOS
// Estructura principal del inventario.
// ============================================

let inventario = [];
let siguienteId = 1;

// ================================================
// AGREGAR PRENDA
// Aplica: objetos + push()
// ================================================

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

// ===================================================
// LISTAR PRENDAS
// Aplica: forEach()
// ============================================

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

// ===================================================
// MOSTRAR PRENDA
// Recibe un objeto y muestra sus propiedades.
// ============================================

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

// ============================================
// BUSCAR PRENDA
// Aplica: find()
// ============================================

function buscarPrenda(nombre) {
    return inventario.find((prenda) =>
        prenda.nombre.toLowerCase().includes(nombre.toLowerCase())
    );
}

// ============================================
// ELIMINAR PRENDA
// Aplica: findIndex() + splice()
// ============================================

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

// ============================================
// EDITAR PRENDA
// Evolución del ejercicio base.
// Aplica: find()
// ============================================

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

// ============================================
// CALCULAR INVERSIÓN TOTAL
// Aplica: reduce()
// ============================================

function calcularInversionTotal() {
    return inventario.reduce((total, prenda) => {
        return total + prenda.precioCompra * prenda.cantidad;
    }, 0);
}

// ============================================
// CALCULAR VALOR TOTAL DE VENTA
// Aplica: reduce()
// ============================================

function calcularValorVentaTotal() {
    return inventario.reduce((total, prenda) => {
        return total + prenda.precioVenta * prenda.cantidad;
    }, 0);
}

// ============================================
// CALCULAR UTILIDAD ESPERADA
// Aplica: reduce()
// ============================================

function calcularUtilidadEsperada() {
    return inventario.reduce((total, prenda) => {
        return total + (prenda.precioVenta - prenda.precioCompra) * prenda.cantidad;
    }, 0);
}

// ============================================
// PRENDA CON MAYOR GANANCIA
// Aplica: reduce()
// ============================================

function prendaMayorGanancia() {
    if (inventario.length === 0) return null;

    return inventario.reduce((mayor, prenda) => {
        const gananciaMayor = mayor.precioVenta - mayor.precioCompra;
        const gananciaActual = prenda.precioVenta - prenda.precioCompra;

        return gananciaActual > gananciaMayor ? prenda : mayor;
    });
}

// ============================================
// PRENDA CON MENOR GANANCIA
// Aplica: reduce()
// ============================================

function prendaMenorGanancia() {
    if (inventario.length === 0) return null;

    return inventario.reduce((menor, prenda) => {
        const gananciaMenor = menor.precioVenta - menor.precioCompra;
        const gananciaActual = prenda.precioVenta - prenda.precioCompra;

        return gananciaActual < gananciaMenor ? prenda : menor;
    });
}

// ============================================
// STOCK TOTAL
// Aplica: reduce()
// ============================================

function stockTotal() {
    return inventario.reduce((total, prenda) => total + prenda.cantidad, 0);
}

// ============================================
// FILTRAR POR ORIGEN
// Aplica: filter()
// ============================================

function filtrarPorOrigen(origen) {
    return inventario.filter((prenda) =>
        prenda.origen.toLowerCase() === origen.toLowerCase()
    );
}

// ============================================
// EXPORTAR FUNCIONES
// Permite usar estas funciones desde inventario.js
// mediante require().
// ============================================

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