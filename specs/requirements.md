# Requirements

## Requerimientos Funcionales
1. **Inventario (Carga de Libros)**: Permitir registrar nuevos libros. Campos requeridos: Categoría (Pestaña), Nombre, Editorial, Cantidad Total.
2. **Préstamos**: Registrar a quién se presta ("Prestamo a"), Grado, Cantidad prestada, y Fecha de préstamo. El sistema debe soportar préstamos múltiples descontando stock de la fila "maestra" original y clonando la fila para registrar el préstamo específico.
3. **Devoluciones**: Registrar la Fecha de devolución y actualizar estado ("Devuelto: SI/NO"). El sistema debe devolver la cantidad prestada a la fila original para restablecer el stock disponible.
4. **Catálogo Unificado**: Visualización en tiempo real del estado de los libros agrupados de todas las categorías disponibles.

## Requerimientos No Funcionales
1. **Integración con Hoja Plana Existente**: El sistema debe adaptarse a la hoja de cálculo existente, dividida en pestañas categóricas (MANUALES, MATEMATICA, etc.) y utilizando el esquema plano de 9 columnas.
2. **Costo Cero y Sin Servidores**: Uso de Google Sheets como base de datos y Google Apps Script como entorno de ejecución (Backend/Frontend).
3. **Gestión de Entornos**: Uso estricto de las URLs `/dev` para desarrollo y `/exec` para despliegues versionados de producción.
4. **Gestión de Estado y Asincronía**: El frontend (Vanilla JS) utilizará comunicación asíncrona no bloqueante (spinners de carga) y prevención de doble envío.
5. **Identidad Visual Premium**: Implementación del diseño institucional dictado en `DESING.md`, utilizando la paleta definida (Azul `#1A538A`, Light `#70C5F2`, Éxito `#66BB21`).
