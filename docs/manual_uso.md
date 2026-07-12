# Manual de Uso del Sistema de Biblioteca

Bienvenido al manual de uso del sistema. Esta aplicación web te permite gestionar todo el inventario y flujo de libros del colegio de manera rápida y sin que tengas que mirar la planilla de cálculo.

## Interfaz Principal

Al ingresar al sistema verás tres pestañas principales en la parte superior:
1. **Préstamos**: Para registrar cuando alguien se lleva un libro.
2. **Devoluciones**: Para ver quiénes tienen libros en su poder y registrar cuando los devuelven.
3. **Cargar Libro**: Para agregar nuevos títulos al inventario de la biblioteca.

---

## 1. ¿Cómo Cargar un Nuevo Libro al Inventario?

Antes de poder prestar libros, estos deben estar registrados en el sistema.

1. Haz clic en la pestaña **Cargar Libro**.
2. **Categoría**: Selecciona en qué sección se guardará el libro (por ejemplo, *MANUALES* o *MATEMATICA*).
3. **Título del Libro**: Escribe el nombre completo (ej. *Matemática 4*).
4. **Editorial / Autor**: Ingresa el nombre de la editorial o autor.
5. **Cantidad Total**: Coloca cuántas copias físicas de este libro acaban de llegar a la biblioteca.
6. Presiona el botón azul **Guardar Libro**. 
Verás un cartel verde de éxito. El libro ya está listo para ser prestado.

---

## 2. ¿Cómo Registrar un Préstamo?

Cuando un alumno o docente quiere llevarse un libro:

1. Haz clic en la pestaña **Préstamos**.
2. **Libro a Prestar**: Abre la lista desplegable. Verás todos los libros disponibles y entre corchetes la categoría a la que pertenecen, además de la cantidad de copias que quedan en stock.
   - *Nota: Si un libro no tiene stock disponible, no aparecerá en esta lista.*
3. **Prestar a**: Escribe el nombre completo de quien se lleva el libro (Ej. *Juan Pérez*).
4. **Grado / Curso**: Indica el aula del alumno (Ej. *4to A*).
5. **Cantidad**: Lo normal es `1`.
6. **Fecha de Devolución**: Selecciona en el calendario qué día debería retornar el libro.
7. Haz clic en **Registrar Préstamo**.

> **¿Qué hace el sistema por detrás?**
> Resta una copia del inventario general para que nadie más la pueda pedir, y genera un registro a nombre del alumno.

---

## 3. ¿Cómo Registrar una Devolución?

Cuando un libro retorna a la biblioteca:

1. Haz clic en la pestaña **Devoluciones**.
2. El sistema cargará automáticamente una lista con todos los **Préstamos Activos** (libros que están fuera de la biblioteca).
3. Busca en la lista el nombre del libro o del alumno.
4. Presiona el botón verde **Devolver** que está a la derecha del registro.
5. El sistema procesará la devolución, quitará el registro de esta lista y automáticamente sumará esa copia de vuelta al stock disponible en el inventario.
