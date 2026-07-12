# Guía de Implementación para la Escuela

¡Hola! Esta guía está diseñada para que cualquier persona del colegio (docentes, bibliotecarios o administrativos) pueda poner a funcionar el nuevo Sistema de Biblioteca en tan solo unos minutos, sin necesidad de conocimientos técnicos.

---

## 1. Preparar la Hoja de Cálculo

El sistema se conecta a una planilla de Google Sheets que servirá como tu base de datos.
1. Entra a tu cuenta de Google del colegio y crea una **Nueva Hoja de Cálculo en Blanco**.
2. Ponle un nombre fácil de reconocer, por ejemplo: `Inventario Biblioteca 2026`.
3. **Paso crítico**: Ve al menú superior, haz clic en **Extensiones** y selecciona **Apps Script**. Esto abrirá una nueva pestaña con un editor de código.

## 2. Copiar el Código del Sistema

En la nueva pestaña que se abrió (Apps Script), verás un menú a la izquierda donde puedes crear archivos. Necesitas crear **cuatro (4) archivos** copiando y pegando el código que te hemos provisto:

1. **`Code.gs`** (Este archivo ya viene creado por defecto. Borra lo que tenga adentro y pega el contenido de nuestro `Code.gs`).
   - **Nota sobre Correos:** En las primeras líneas de este archivo verás una variable llamada `CORREO_NOTIFICACIONES`. Escribe allí el correo electrónico (entre comillas) donde quieres recibir los avisos de cada préstamo.
2. Haz clic en el símbolo **"+" (Añadir un archivo)**, selecciona **HTML** y ponle de nombre **`index`**. Pega allí el contenido de nuestro `index.html`.
3. Haz clic en **"+"** de nuevo, selecciona **HTML** y ponle **`style.css`**. Pega allí nuestro código CSS.
4. Haz clic en **"+"** por última vez, selecciona **HTML** y ponle **`script.js`**. Pega allí nuestro código JS.
5. Haz clic en el ícono del **Disquete** (Guardar) para guardar todo.

## 3. Configurar las Imágenes (Logo y Banners)

Google Apps Script funciona en la nube, por lo que **no puede leer las imágenes de tu computadora**. Para que el logo y los fondos se vean en el sistema:
1. Sube las 5 imágenes de la carpeta `assets` a tu **Google Drive**.
2. Haz clic derecho sobre cada imagen subida > **Compartir** > Cambia el acceso general a **"Cualquier usuario que tenga el vínculo"**.
3. Copia el vínculo. El vínculo tendrá un formato parecido a este: `https://drive.google.com/file/d/CODIGO_LARGO/view?usp=sharing`.
4. Ve al código `index.html` que acabas de pegar, busca donde dice `../assets/Logo-LL.jpeg` y cámbialo por el enlace de tu Google Drive. Pero ¡OJO! para que funcione debes cambiar `/file/d/` por `/uc?export=view&id=` y quitar el `/view...` final.
   *Ejemplo final:* `https://drive.google.com/uc?export=view&id=CODIGO_LARGO`
5. Repite este paso con `prestar_libro.png`, `devolver_libro.png`, y `agregar_libro.png` en el archivo `index.html`.
6. Ve a `style.css.html` y reemplaza la ruta del fondo (`../assets/background_biblioteca.png`) usando el mismo método.

## 4. Inicializar las Pestañas (¡El paso mágico!)

Para que el sistema sepa dónde guardar los libros, necesita que tu hoja de cálculo tenga pestañas con nombres específicos (MANUALES, MATEMATICA, etc.).
1. En el editor de Apps Script, asegúrate de estar viendo el archivo `Code.gs`.
2. En la barra superior, verás un botón que dice **Ejecutar**. Justo a su izquierda hay un menú desplegable. Haz clic ahí y selecciona la opción **`inicializarHojas`**.
3. Haz clic en **Ejecutar**.
4. Google te pedirá **Permisos de Autorización** (porque el script necesita leer tu hoja). Haz clic en "Revisar permisos", elige tu cuenta, ve a "Configuración Avanzada" y dale a "Ir al script (inseguro)". Haz clic en "Permitir".

> [!SUCCESS]
> **¡Listo!** Si vuelves a tu hoja de cálculo original, verás que mágicamente se crearon todas las pestañas de categorías (MATEMATICA, HISTORIA, etc.) con sus columnas ordenadas.

## 4. Obtener el Enlace de la Aplicación

Para poder usar el sistema y dárselo a los docentes, necesitas el "Link" de tu aplicación web.
1. En el editor de Apps Script, ve al botón azul arriba a la derecha que dice **Implementar** (Deploy).
2. Selecciona **Nueva implementación**.
3. Haz clic en el ícono de engranaje (⚙️) y elige **Aplicación Web**.
4. En "Ejecutar como", elige **Tú**.
5. En "Quién tiene acceso", elige **Cualquier usuario** (o "Cualquier persona dentro de tu dominio" si quieres restringirlo).
6. Haz clic en **Implementar**.

Se generará una URL larga. **Ese es el enlace de tu sistema de biblioteca**. ¡Guárdalo en tus favoritos y compártelo con el personal!
