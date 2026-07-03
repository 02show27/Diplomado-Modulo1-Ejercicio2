const readline = require("readline");
const { mostrarMenu } = require("./menu");

const {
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
} = require("./productos");

// ============================================
// CONFIGURACIÓN DE READLINE - NODE.JS
// ============================================

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// ============================================
// FUNCIÓN BASE PARA HACER PREGUNTAS EN CONSOLA
// ============================================

function preguntar(texto) {
    return new Promise((resolve) => {
        rl.question(texto, (respuesta) => {
            resolve(respuesta);
        });
    });
}

// ============================================
// VALIDACIONES GENERALES
// ============================================

async function pedirTexto(mensaje) {
    const texto = await preguntar(mensaje);

    if (!texto.trim()) {
        console.log("\nError: el campo no puede estar vacío.");
        return null;
    }

    return texto.trim();
}

async function pedirNumero(mensaje) {
    const numero = Number(await preguntar(mensaje));

    if (isNaN(numero) || numero < 0) {
        console.log("\nError: debe ingresar un número válido mayor o igual a cero.");
        return null;
    }

    return numero;
}

// ============================================
// PEDIR DATOS DE UNA PRENDA
// Evolución del producto base del ejercicio:
// id, nombre, precio, stock
//
// Ahora el producto evoluciona a prenda:
// id, nombre, categoria, origen, marca,
// precioCompra, precioVenta, cantidad
// ============================================

async function pedirDatosPrenda() {
    const nombre = await pedirTexto("Nombre de la prenda: ");
    if (nombre === null) return null;

    const categoria = await pedirTexto("Categoría: ");
    if (categoria === null) return null;

    const origen = await pedirTexto("Origen [EEUU/Corea]: ");
    if (origen === null) return null;

    const marca = await pedirTexto("Marca: ");
    if (marca === null) return null;

    const precioCompra = await pedirNumero("Precio de compra: ");
    if (precioCompra === null) return null;

    const precioVenta = await pedirNumero("Precio de venta: ");
    if (precioVenta === null) return null;

    const cantidad = await pedirNumero("Cantidad: ");
    if (cantidad === null) return null;

    return {
        nombre,
        categoria,
        origen,
        marca,
        precioCompra,
        precioVenta,
        cantidad
    };
}

// ============================================
// OPCIÓN 1 - AGREGAR PRENDA
// Aplica: objetos + push()
// ============================================

async function opcionAgregarPrenda() {
    console.log("\n[Agregar prenda]");

    const datos = await pedirDatosPrenda();
    if (!datos) return;

    agregarPrenda(
        datos.nombre,
        datos.categoria,
        datos.origen,
        datos.marca,
        datos.precioCompra,
        datos.precioVenta,
        datos.cantidad
    );
}

// ============================================
// OPCIÓN 3 - BUSCAR PRENDA
// Aplica: find()
// ============================================

async function opcionBuscarPrenda() {
    console.log("\n[Buscar prenda]");

    const nombre = await pedirTexto("Ingrese el nombre de la prenda: ");
    if (nombre === null) return;

    const prenda = buscarPrenda(nombre);

    if (!prenda) {
        console.log("\nPrenda no encontrada.");
        return;
    }

    console.log("\nPrenda encontrada:\n");
    mostrarPrenda(prenda);
}

// ============================================
// OPCIÓN 4 - CALCULAR INVERSIÓN TOTAL
// Aplica: reduce()
// ============================================

function opcionInversionTotal() {
    console.log("\n[Inversión total]");
    console.log(`\nInversión total en almacén: Bs ${calcularInversionTotal().toFixed(2)}`);
}

// ============================================
// OPCIÓN 5 - ELIMINAR PRENDA
// Aplica: findIndex() + splice()
// ============================================

async function opcionEliminarPrenda() {
    console.log("\n[Eliminar prenda]");

    const id = await pedirNumero("Ingrese el ID de la prenda a eliminar: ");
    if (id === null) return;

    eliminarPrenda(id);
}

// ============================================
// OPCIÓN 6 - EDITAR PRENDA
// Evolución del ejercicio base
// ============================================

async function opcionEditarPrenda() {
    console.log("\n[Editar prenda]");

    const id = await pedirNumero("Ingrese el ID de la prenda a editar: ");
    if (id === null) return;

    const datos = await pedirDatosPrenda();
    if (!datos) return;

    editarPrenda(
        id,
        datos.nombre,
        datos.categoria,
        datos.origen,
        datos.marca,
        datos.precioCompra,
        datos.precioVenta,
        datos.cantidad
    );
}

// ============================================
// OPCIÓN 7 - PRENDA CON MAYOR GANANCIA
// Aplica: reduce()
// ============================================

function opcionMayorGanancia() {
    console.log("\n[Prenda con mayor ganancia]");

    const prenda = prendaMayorGanancia();

    if (!prenda) {
        console.log("\nEl inventario está vacío.");
        return;
    }

    mostrarPrenda(prenda);
}

// ============================================
// OPCIÓN 8 - PRENDA CON MENOR GANANCIA
// Aplica: reduce()
// ============================================

function opcionMenorGanancia() {
    console.log("\n[Prenda con menor ganancia]");

    const prenda = prendaMenorGanancia();

    if (!prenda) {
        console.log("\nEl inventario está vacío.");
        return;
    }

    mostrarPrenda(prenda);
}

// ============================================
// OPCIÓN 9 - STOCK TOTAL
// Aplica: reduce()
// ============================================

function opcionStockTotal() {
    console.log("\n[Stock total]");
    console.log(`\nStock total del inventario: ${stockTotal()} unidades`);
}

// ============================================
// OPCIÓN 10 - FILTRAR POR ORIGEN
// Aplica: filter() + forEach()
// ============================================

async function opcionFiltrarPorOrigen() {
    console.log("\n[Filtrar por origen]");

    const origen = await pedirTexto("Ingrese origen [EEUU/Corea]: ");
    if (origen === null) return;

    const prendas = filtrarPorOrigen(origen);

    if (prendas.length === 0) {
        console.log("\nNo existen prendas registradas con ese origen.");
        return;
    }

    console.log(`\nPrendas importadas de ${origen}:\n`);

    prendas.forEach((prenda) => {
        mostrarPrenda(prenda);
    });
}

// ============================================
// OPCIÓN 11 - REPORTE FINANCIERO
// Aplica: funciones reutilizables + reduce()
// ============================================

function opcionReporteFinanciero() {
    console.log("\n[Reporte financiero]");

    const inversion = calcularInversionTotal();
    const valorVenta = calcularValorVentaTotal();
    const utilidad = calcularUtilidadEsperada();

    console.log(`\nInversión total      : Bs ${inversion.toFixed(2)}`);
    console.log(`Valor total de venta : Bs ${valorVenta.toFixed(2)}`);
    console.log(`Utilidad esperada    : Bs ${utilidad.toFixed(2)}`);
    console.log(`Stock total          : ${stockTotal()} unidades`);
}

// ============================================
// FUNCIÓN PRINCIPAL DEL SISTEMA
// Aplica: menú, switch, funciones y ciclo while
// ============================================

async function iniciarInventario() {
    let salir = false;

    while (!salir) {
        mostrarMenu();

        const opcion = await preguntar("Elija una opción [1-12]: ");

        switch (opcion) {
            case "1":
                await opcionAgregarPrenda();
                break;

            case "2":
                listarPrendas();
                break;

            case "3":
                await opcionBuscarPrenda();
                break;

            case "4":
                opcionInversionTotal();
                break;

            case "5":
                await opcionEliminarPrenda();
                break;

            case "6":
                await opcionEditarPrenda();
                break;

            case "7":
                opcionMayorGanancia();
                break;

            case "8":
                opcionMenorGanancia();
                break;

            case "9":
                opcionStockTotal();
                break;

            case "10":
                await opcionFiltrarPorOrigen();
                break;

            case "11":
                opcionReporteFinanciero();
                break;

            case "12":
                console.log("\nGracias por utilizar IMPORT FASHION INVENTORY SYSTEM v2.0.");
                salir = true;
                break;

            default:
                console.log("\nOpción inválida. Intente nuevamente.");
                break;
        }

        if (!salir) {
            await preguntar("\nPresione ENTER para volver al menú...");
        }
    }

    rl.close();
}

// ============================================
// INICIO DEL PROGRAMA
// ============================================

iniciarInventario();