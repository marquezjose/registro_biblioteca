# Tasks

## Tareas de Implementación Completadas

- [x] **1. Inicialización del Proyecto**
  - [x] Definición del plan de implementación con los campos de datos confirmados.
  - [x] Creación de la estructura de archivos local para el entorno de Apps Script (`Code.gs`, `index.html`, etc.).

- [x] **2. Desarrollo del Backend (`Code.gs`)**
  - [x] Creación de la función `doGet()` para servir la Web App.
  - [x] Funciones para interactuar con la pestaña `Libros` (`obtenerInventario`, `registrarLibro`).
  - [x] Funciones para interactuar con la pestaña `Prestamos` (`procesarPrestamo`, `procesarDevolucion`, `obtenerPrestamosActivos`).
  - [x] Función de soporte `inicializarHojas()` para generar automáticamente las pestañas necesarias.

- [x] **3. Diseño y Estilos (`style.css.html`)**
  - [x] Configuración de la paleta institucional (Variables y Tokens CSS).
  - [x] Creación de estilos para el layout, barras de navegación (tabs), inputs, botones y modales de feedback.

- [x] **4. Maquetación UI (`index.html`)**
  - [x] Estructura principal en un layout de SPA (Single Page Application).
  - [x] Formulario de carga de libros en inventario.
  - [x] Formulario de préstamo con selección dinámica de libro y cantidades.
  - [x] Vista interactiva de devoluciones con el listado de préstamos activos.

- [x] **5. Lógica Frontend (`script.js.html`)**
  - [x] Controladores de navegación entre las distintas vistas.
  - [x] Manejo asíncrono robusto mediante `google.script.run`.
  - [x] Prevención de envíos múltiples (Idempotencia mediante deshabilitación de botones y spinners de carga).
  - [x] Renderizado dinámico de los catálogos y cálculos de stock disponible.

## Tareas Pendientes (Usuario)

- [ ] Subir/Sincronizar el código al entorno de Google Apps Script (vía `clasp push` o manual).
- [ ] Ejecutar `inicializarHojas()` desde el editor web para preparar Google Sheets.
- [ ] Realizar un despliegue de prueba (`/dev`) para validar el flujo.
- [ ] Lanzar el despliegue de producción (`/exec`).
