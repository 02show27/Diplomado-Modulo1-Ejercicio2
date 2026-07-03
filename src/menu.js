// ============================================
// IMPORT FASHION INVENTORY SYSTEM v2.0
// Módulo 1 - Ejercicio 2
// Archivo: menu.js
//
// Evolución del Gestor de Inventario desarrollado
// en clase.
// ============================================

// ============================================
// MENÚ PRINCIPAL DEL SISTEMA
// Evolución del menú base:
//
// Clase
// --------------------------
// 1. Agregar producto
// 2. Listar productos
// 3. Buscar producto
// 4. Calcular valor total
// 5. Eliminar producto
// 6. Salir
//
// Proyecto Final
// --------------------------
// Se amplían las funcionalidades para gestionar
// un inventario de prendas importadas.
// ============================================

function mostrarMenu() {

    console.clear();

    console.log("==========================================");
    console.log(" IMPORT FASHION INVENTORY SYSTEM v2.0");
    console.log("==========================================");

    console.log("1. ➕ Agregar prenda");
    console.log("2. 📋 Listar prendas");
    console.log("3. 🔍 Buscar prenda");
    console.log("4. 💰 Calcular inversión total");
    console.log("5. 🗑️ Eliminar prenda");
    console.log("6. 📌 Editar prenda");
    console.log("7. 📋Prenda con mayor ganancia");
    console.log("8. 📋Prenda con menor ganancia");
    console.log("9. 📋Stock total");
    console.log("10.✅Filtrar por origen");
    console.log("11.📊 Reporte financiero");
    console.log("12.🚪Salir");

    console.log("==========================================");
}

// ============================================
// EXPORTAR FUNCIÓN
// Permite reutilizar el menú desde inventario.js
// mediante require().
// ============================================

module.exports = {
    mostrarMenu
};