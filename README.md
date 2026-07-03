# IMPORT FASHION INVENTORY SYSTEM v2.0

## Descripción

**IMPORT FASHION INVENTORY SYSTEM v2.0** es una aplicación de consola desarrollada en **JavaScript** utilizando **Node.js**.

Este proyecto corresponde al **Módulo 1 – Sesión 3: Estructuras de Datos y Funciones** del Diplomado en Desarrollo y Programación Web Full Stack.

El sistema representa la **evolución del Gestor de Inventario desarrollado durante la clase**, ampliando las funcionalidades del ejercicio original mediante la aplicación de programación modular, validación de datos y nuevos procesos de gestión para una empresa dedicada a la **importación y comercialización de prendas de vestir provenientes de Estados Unidos (EE.UU.) y Corea del Sur**.

Durante su desarrollo se aplican los principales conceptos estudiados en la sesión, como **Arrays, Objetos, Funciones y Métodos Avanzados de Arrays**, integrándolos en un proyecto práctico de mayor alcance.

---

# Objetivos

Aplicar los conceptos desarrollados durante la Sesión 3 mediante la construcción de un sistema de inventario basado en JavaScript y Node.js.

Se implementan los siguientes temas:

- Arrays
- Objetos
- Arrays de Objetos
- Funciones
- Modularización
- Programación estructurada
- Búsquedas de información
- Recorridos de datos
- Métodos avanzados de Arrays
- Validación de datos
- Entrada y salida por consola
- Lógica de negocio

---

# Evolución del proyecto

El ejercicio desarrollado durante la clase consistía en un **Gestor de Inventario** con las siguientes operaciones:

1. Agregar producto
2. Listar productos
3. Buscar producto
4. Calcular valor total
5. Eliminar producto
6. Salir

A partir de esa base se desarrolló una versión evolucionada orientada a un caso de negocio real, incorporando nuevas funcionalidades, estructura modular y reportes financieros.

---

# Caso de negocio

La empresa importa ropa americana y coreana para su comercialización en el mercado nacional.

Cada prenda registrada almacena la siguiente información:

- ID
- Nombre de la prenda
- Categoría
- País de origen (EE.UU. o Corea del Sur)
- Marca
- Precio de compra
- Precio de venta
- Cantidad disponible en almacén

Con estos datos el sistema genera diferentes indicadores financieros para facilitar la administración del inventario.

---

# Funcionalidades

El sistema permite realizar las siguientes operaciones:

1. Agregar prenda
2. Listar prendas
3. Buscar prenda
4. Calcular inversión total del almacén
5. Eliminar prenda
6. Editar prenda
7. Mostrar la prenda con mayor ganancia
8. Mostrar la prenda con menor ganancia
9. Mostrar el stock total disponible
10. Filtrar prendas por país de origen
11. Generar reporte financiero
12. Salir del sistema

---

# Indicadores financieros

El sistema calcula automáticamente:

- Inversión total del almacén
- Valor total de venta
- Utilidad esperada
- Ganancia por cada prenda
- Stock total disponible
- Prenda con mayor rentabilidad
- Prenda con menor rentabilidad

---

# Tecnologías utilizadas

- JavaScript (ES6)
- Node.js
- Visual Studio Code
- Git Bash
- Git
- GitHub

---

# Estructura del proyecto

```text
02-sesion-3-gestor-inventario/
│
├── package.json
├── README.md
├── .gitignore
│
└── src/
    ├── inventario.js
    ├── productos.js
    └── menu.js
```

---

# Instalación

Ingresar a la carpeta del proyecto:

```bash
cd 02-sesion-3-gestor-inventario
```

Instalar las dependencias del proyecto:

```bash
npm install
```

---

# Ejecutar la aplicación

```bash
npm start
```

---

# Menú principal

```text
==========================================
 IMPORT FASHION INVENTORY SYSTEM v2.0
==========================================

1.  Agregar prenda
2.  Listar prendas
3.  Buscar prenda
4.  Calcular inversión total
5.  Eliminar prenda
6.  Editar prenda
7.  Prenda con mayor ganancia
8.  Prenda con menor ganancia
9.  Stock total
10. Filtrar por origen
11. Reporte financiero
12. Salir

==========================================
```

---

# Arquitectura del sistema

El proyecto se encuentra organizado de forma modular.

## inventario.js

Archivo principal del sistema.

Responsabilidades:

- Controlar el flujo de ejecución.
- Mostrar el menú principal.
- Leer las opciones del usuario.
- Validar las entradas.
- Coordinar las operaciones del inventario.

---

## menu.js

Responsable de mostrar el menú principal del sistema.

Su única función consiste en presentar las opciones disponibles al usuario.

---

## productos.js

Contiene toda la lógica de negocio del sistema.

Entre sus funciones principales se encuentran:

- Registrar prendas.
- Listar información.
- Buscar prendas.
- Editar registros.
- Eliminar registros.
- Calcular inversión.
- Calcular utilidad.
- Filtrar por origen.
- Generar indicadores financieros.

---

# Conceptos de programación aplicados

Durante el desarrollo del proyecto se utilizaron los siguientes conceptos vistos en la Sesión 3:

- Variables
- Constantes
- Objetos
- Arrays
- Arrays de Objetos
- Funciones
- Modularización
- Programación estructurada
- Operadores aritméticos
- Operadores de comparación
- Condicionales (`if`, `switch`)
- Bucles (`while`)
- Métodos de Arrays:
  - `push()`
  - `find()`
  - `findIndex()`
  - `filter()`
  - `forEach()`
  - `reduce()`
  - `splice()`
- Validación de datos
- Entrada por consola mediante `readline`
- Importación y exportación de módulos (`require()` y `module.exports`)

---

# Mejoras implementadas

Además de los requerimientos originales del ejercicio de clase, se incorporaron nuevas funcionalidades:

- Sistema orientado a una empresa importadora de ropa.
- Gestión de prendas estadounidenses y coreanas.
- Registro de categoría y marca.
- Registro del país de origen.
- Precio de compra y precio de venta.
- Cálculo automático de utilidad por producto.
- Cálculo de inversión total.
- Cálculo del valor total de venta.
- Reporte financiero del inventario.
- Búsqueda sin distinguir mayúsculas y minúsculas.
- Filtrado por país de origen.
- Identificación de la prenda con mayor rentabilidad.
- Identificación de la prenda con menor rentabilidad.
- Cálculo del stock total.
- Organización modular del proyecto.
- Validación completa de entradas.
- Separación de responsabilidades entre módulos.

---

# Autor

**Jhonny Tito Castro**

Diplomado en Desarrollo y Programación Web Full Stack

**Módulo 1 – Sesión 3 – Estructuras de Datos y Funciones**

---

# Licencia

Proyecto desarrollado con fines académicos como parte del Diplomado en Desarrollo y Programación Web Full Stack.