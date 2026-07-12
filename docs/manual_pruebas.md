# Manual de Pruebas (Testing)

Este documento incluye los escenarios clave que deben validarse (QA) para asegurar la integridad de la base de datos y la interfaz de usuario. Las pruebas deben realizarse en la URL de desarrollo (`/dev`).

## Escenario 1: Inicialización de la Base de Datos
- **Acción**: Ejecutar la función `inicializarHojas()` desde el editor de Apps Script en un Google Sheets completamente en blanco.
- **Resultado Esperado**: Se deben crear exactamente 11 pestañas (MANUALES, TECNOLOGICOS, etc.) y la Fila 1 de cada pestaña debe contener los 9 encabezados en negrita (CANTIDAD, NOMBRE, EDITORIAL, GRADO, etc.).

## Escenario 2: Creación de Fila Maestra (Carga de Libro)
- **Acción**: Ir a la pestaña "Cargar Libro" en la UI. Seleccionar "MATEMATICA", nombre "Libro de Prueba", Editorial "Editorial X", Cantidad "3".
- **Resultado Esperado**: 
  1. En la UI, el formulario se reinicia y se muestra mensaje de éxito verde.
  2. En el Google Sheets, pestaña "MATEMATICA", aparece una nueva fila con los datos llenos en las columnas A, B, C y las columnas D hasta la I totalmente vacías.

## Escenario 3: Préstamo Simple y Clonación
- **Acción**: Ir a la pestaña "Préstamos". En el desplegable debe aparecer `[MATEMATICA] Libro de Prueba (Disponibles: 3)`. Seleccionarlo. Pedir 1 unidad para "Alumno Juan" de "4to". Enviar formulario.
- **Resultado Esperado**:
  1. En Google Sheets (pestaña MATEMATICA), la fila original (maestra) ahora indica CANTIDAD = 2.
  2. Se creó una **nueva fila** abajo, con el mismo nombre y editorial, pero con los datos de "Alumno Juan", "4to", CANTIDAD PRESTADA = 1 y DEVUELTO = NO.

## Escenario 4: Préstamo Múltiple Simulado
- **Acción**: Ir a la pestaña "Préstamos" y prestar nuevamente el mismo libro (ahora disponible 2) a "Alumna María" de "5to".
- **Resultado Esperado**:
  1. La fila maestra original ahora indica CANTIDAD = 1.
  2. Aparece una tercera fila con los datos del préstamo de María. Ahora hay 3 filas del mismo libro, dos de ellas son préstamos activos.

## Escenario 5: Visualización de Activos
- **Acción**: Ir a la pestaña "Devoluciones".
- **Resultado Esperado**: Deben listarse exactamente dos préstamos: el de Juan y el de María, independientemente de que provengan del mismo libro o de categorías diferentes.

## Escenario 6: Devolución y Restitución de Stock
- **Acción**: En la pestaña "Devoluciones", hacer clic en "Devolver" en el registro de "Alumno Juan".
- **Resultado Esperado**:
  1. La fila desaparece de la interfaz de la pestaña Devoluciones.
  2. En Google Sheets, la fila de Juan cambia su columna I (`DEVUELTO`) a "SI".
  3. **CRÍTICO**: La fila maestra suma 1 de stock automáticamente, pasando de CANTIDAD = 1 a CANTIDAD = 2.

## Escenario 7: Idempotencia (Prevención de Errores)
- **Acción**: Intentar presionar múltiples veces seguidas (como doble clic rápido) el botón de "Registrar Préstamo" o "Guardar Libro".
- **Resultado Esperado**: El botón debe deshabilitarse inmediatamente y volverse gris tras el primer clic, previniendo entradas duplicadas en Google Sheets.

## Escenario 8: Pruebas de Seguridad (Inyección XSS)
- **Acción**: Intentar registrar un préstamo colocando en el campo "Prestar a" el siguiente texto: `<script>alert('hack')</script>Juan`.
- **Resultado Esperado**: El backend lo guardará sanitizado como `&lt;script&gt;alert(&#x27;hack&#x27;)&lt;&#x2F;script&gt;Juan`. Al visualizarlo en la pestaña "Devoluciones", el navegador mostrará el texto tal cual sin ejecutar el script malicioso (Prevención XSS exitosa).

## Escenario 9: Pruebas de Seguridad (Cantidades Negativas)
- **Acción**: (Prueba avanzada mediante consola o Postman) Intentar enviar un formulario manipulado donde la cantidad solicitada sea `-5`.
- **Resultado Esperado**: El backend debe lanzar una excepción de validación y devolver el mensaje: `"La cantidad debe ser un número entero mayor o igual a 1"`. El inventario no se verá alterado.
