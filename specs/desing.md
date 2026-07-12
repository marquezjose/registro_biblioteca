# Design

## Arquitectura de Datos (Google Sheets Plano y Multi-Hoja)

El sistema opera sobre un documento compuesto por múltiples pestañas categóricas (`MANUALES`, `MATEMATICA`, `GEOGRAFIA`, etc.). En lugar de tener entidades relacionales (Libros vs Préstamos), utiliza un esquema **plano** de clonación de filas para mantener el historial.

**Esquema de Columnas (Estricto):**
1. `CANTIDAD` (Stock)
2. `NOMBRE` (Título del libro)
3. `EDITORIAL`
4. `GRADO` (Curso del alumno)
5. `PRÉSTAMO A:` (Nombre de a quién se le prestó)
6. `CANTIDAD PRESTADA`
7. `FECHA DE PRÉSTAMO`
8. `FECHA DE DEVOLUCIÓN`
9. `DEVUELTO - SI O NO`

### Lógica de Clonación (Transacciones)
- **Carga Maestra:** Cuando se añade un libro, se crea una fila "Maestra" donde el campo `PRÉSTAMO A:` queda vacío. El stock total se anota en `CANTIDAD`.
- **Préstamo:** El sistema busca la fila maestra. Descuenta la cantidad prestada de esa fila original y hace un `appendRow` (clona la fila al final de la hoja), llenando los campos `GRADO`, `PRÉSTAMO A:`, etc., y estableciendo `DEVUELTO` en "NO".
- **Devolución:** El sistema localiza la fila clonada activa, cambia `DEVUELTO` a "SI", y luego busca nuevamente la fila maestra correspondiente para sumarle el stock de vuelta.

## Arquitectura Web (Apps Script Web App)

- **Backend (`Code.gs`)**: 
  - Iteración sobre un arreglo de categorías (`CATEGORIAS = ["MANUALES", ...]`) para consolidar inventario y préstamos activos globalmente.
  - Generación de respuestas JSON unificadas para el frontend.
- **Frontend**: SPA (Single Page Application) dividida en tres módulos:
  - Registro de Inventario con selector de Categoría destino.
  - Préstamos con selección de libros y campo "Grado".
  - Devoluciones.
- **UI/UX**: Componentes responsivos, prevención de clicks dobles mediante loaders e inhabilitación asíncrona de formularios.
