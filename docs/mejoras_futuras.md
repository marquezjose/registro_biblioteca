# Mejoras Futuras (Roadmap)

El sistema ha sido diseñado como un Producto Mínimo Viable (MVP) enfocado en resolver el registro, préstamo y evolución de los libros mediante un esquema de fila clonada. Para futuras versiones, se sugieren las siguientes implementaciones técnicas:

## 1. Módulo de Autenticación (SSO Escolar)
Actualmente el prestatario es introducido de manera manual en un campo de texto libre. 
- **Mejora**: Integrar un listado de Google Contacts o Active Directory mediante las APIS de Google (`AdminDirectory`) para que el campo "Prestar a" sea un buscador dinámico de alumnos y docentes registrados en el dominio del colegio. Esto mitigaría errores de escritura (typos) en los nombres.

## 2. Lectura de Código de Barras / ISBN
Acelerar la carga de libros en el inventario.
- **Mejora**: Añadir una librería de escaneo (como `QuaggaJS` o `Html5-Qrcode`) en la vista del Frontend, que acceda a la cámara web o reciba lectura por pistola USB. Podría consultar la API de Google Books para autocompletar automáticamente el Título y la Editorial basado en el ISBN, evitando carga manual.

## 3. Recordatorios Automáticos por Email (Cron Jobs)
*(Nota: Ya se implementó el envío de comprobantes a la administración mediante `MailApp.sendEmail`)*
- **Mejora**: Implementar un "Trigger" automático (Cron) en Google Apps Script que corra todas las mañanas a las 8:00 AM, revise qué libros vencen el día de la fecha y envíe un correo recordatorio directamente al estudiante para que traiga el libro.

## 4. Historial Visual (Dashboard Analítico)
La hoja actual retiene los libros devueltos, pero la interfaz web no los muestra.
- **Mejora**: Crear una pestaña "Estadísticas" en la SPA que lea las filas donde `DEVUELTO = SI` y genere gráficos de barras mediante Google Charts (ej. *Los libros más pedidos*, *Alumnos que más leen*, *Categorías más demandadas*).

## 5. Búsqueda y Paginación Mejoradas
- **Mejora**: El desplegable de libros actual podría sobrecargarse si la biblioteca alcanza los miles de volúmenes. Se sugiere migrar el `<select>` a un componente de búsqueda (Searchable Dropdown) o autocompletado en tiempo real.
