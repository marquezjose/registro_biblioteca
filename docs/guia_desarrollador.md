# Guía del Desarrollador

Este documento explica las decisiones arquitectónicas y técnicas tomadas en el proyecto para asegurar el correcto mantenimiento futuro.

## 1. Arquitectura General

El sistema es una **Aplicación Web Serverless** construida nativamente sobre Google Apps Script (GAS) utilizando:
- **Backend**: Google Apps Script (`Code.gs`)
- **Base de Datos**: Google Sheets
- **Frontend**: Vanilla JavaScript (`script.js.html`), HTML5 (`index.html`), Vanilla CSS (`style.css.html`).

El patrón arquitectónico principal es el de una **SPA (Single Page Application)**. La función `doGet()` del archivo `Code.gs` compila y sirve todos los archivos HTML y recursos estáticos al cliente de una sola vez usando el motor `HtmlService.createTemplateFromFile()`.

## 2. Paradigma de Datos (Estructura Plana Multi-Hoja)

El sistema tuvo que adaptarse a una estructura de base de datos *pre-existente* y no relacional.
En lugar de tener dos tablas relacionales separadas (`Libros` y `Prestamos` vinculadas por un ID), el colegio opera mediante un **esquema plano y fragmentado**.

- **Fragmentación (Múltiples Pestañas):** La base de datos está dividida por categorías (`MANUALES`, `MATEMATICA`, `GEOGRAFIA`, etc.).
- **Esquema Plano:** La información del ítem físico (Título, Editorial) comparte la misma fila con la transacción temporal (A quién se presta, Fecha).

### Algoritmo de Clonación de Filas

Para permitir múltiples préstamos de un mismo libro sin perder datos de préstamos anteriores, implementamos un **algoritmo transaccional de clonación**:

1. **La Fila Maestra:** Cuando se carga un libro por primera vez, el backend crea una fila en la hoja de la categoría correspondiente. Esta fila es especial porque su columna `PRÉSTAMO A:` (Índice 4 del array) queda vacía. Esta fila custodia el "Stock Total" disponible.
2. **El Préstamo:**
   - Se localiza la fila maestra mediante la búsqueda de Título y celda de Préstamo vacía.
   - Se deduce la `CANTIDAD` de esta fila maestra.
   - El script ejecuta un `appendRow()` clonando la información estática del libro (Título, Editorial) pero llenando los campos transaccionales (Prestatario, Fecha, `DEVUELTO="NO"`) y asignando una `CANTIDAD PRESTADA`.
3. **La Devolución:**
   - El usuario interactúa con la fila clonada y marca `DEVUELTO="SI"`.
   - El backend busca entonces la fila maestra original y le reintegra el stock restado, volviendo a hacer el libro disponible en el inventario.

## 3. Asincronía y Gestión de Estados (Frontend)

Se decidió no usar frameworks pesados (como React o Vue) para optimizar los tiempos de carga del contenedor iframizado de Google.
Toda la gestión asíncrona se maneja a través del API nativo `google.script.run`.

### Prevención de "Doble Envío"
Debido a que Google Apps Script puede tener tiempos de latencia variables (1 a 5 segundos), se implementó un flujo estricto de UI:
1. Al hacer *Submit* en un formulario, la función JavaScript inmediatamente desactiva el botón (`btn.disabled = true`).
2. Despliega un componente visual (`global-spinner`).
3. Oculta el feedback visual anterior.
4. Una vez procesada la llamada (`withSuccessHandler` o `withFailureHandler`), reactiva los controles y muestra el nuevo estado.

### Notificaciones Silenciosas (MailApp)
Se integró `MailApp.sendEmail` en los procesos de transacción para auditoría. Esta función está envuelta en un bloque `try/catch` para fallar silenciosamente. De esta forma, si el servicio de correo de Google falla o alcanza la cuota diaria, el prestatario no se enterará ni se bloqueará el proceso de préstamo.

## 4. Seguridad y Mitigación de Riesgos (Defensa en Profundidad)
Dado que la aplicación no utiliza autenticación para facilitar su acceso, se implementaron mecanismos estrictos de seguridad:
- **Sanitización (XSS):** El backend sanitiza cualquier input de texto (`sanitizarInput`) eliminando caracteres maliciosos `< > " '` antes de inyectarlos en Google Sheets.
- **Escape HTML:** El frontend (`script.js.html`) utiliza la función `escapeHTML()` y `textContent` de forma exhaustiva al renderizar contenido dinámico, evitando que código malicioso almacenado previamente pueda ejecutarse en el navegador.
- **Validación Estricta:** El backend valida obligatoriedad de campos e intercepta cantidades negativas o inválidas (`validarCantidad`) para prevenir la corrupción del inventario.

## 5. Control de Versiones y Seguridad

### Archivos que NUNCA deben commitearse
El archivo `.gitignore` del proyecto excluye automáticamente los siguientes archivos por razones de seguridad:

| Archivo | Razón |
|---------|-------|
| `.clasprc.json` | Contiene tokens OAuth con acceso completo a la cuenta de Google |
| `.clasp.json` | Expone el Script ID del proyecto de Apps Script |
| `.env` / `.env.*` | Variables de entorno que pueden contener credenciales |
| `*.key` / `*.pem` | Claves privadas y certificados |

### Si se commiteó un secreto por accidente
1. **Rotar credenciales inmediatamente** — No esperar. Los bots escanean repositorios públicos constantemente.
2. **Remover del tracking**: `git rm --cached <archivo>`
3. **Limpiar historial** (si el repo es público): Usar `git filter-repo` o BFG Repo-Cleaner
4. **Verificar**: `git check-ignore -v <archivo>` para confirmar que la regla funciona

### Gitignore global (recomendado)
Configurar un gitignore global para archivos personales (IDE/OS) que aplica a TODOS los repositorios:
```bash
git config --global core.excludesfile ~/.gitignore_global
```

## 6. Convenciones CSS y Gestión de Activos (Assets)
Se usó el estándar de BEM modificado con Variables Nativas CSS (`:root`) descritas en la paleta oficial (ver `style.css.html`). El diseño huye de frameworks como Bootstrap para reducir el peso y tener control milimétrico sobre los componentes.

**Limitación de Google Apps Script con Recursos Estáticos:**
Dado que GAS no permite alojar imágenes estáticas pesadas de forma nativa (y convertirlas a Base64 colapsaría el editor web), los assets (`background_biblioteca.png`, logos, banners) deben alojarse en servicios externos o directamente en Google Drive. Para utilizarlas, se extrae el ID del archivo y se inyecta en los tags `<img>` o `url()` usando el endpoint: `https://drive.google.com/uc?export=view&id=[FILE_ID]`.
