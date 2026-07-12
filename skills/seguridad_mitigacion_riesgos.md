# Skill 1: Seguridad y Mitigación de Riesgos en Entornos Públicos Serverless

## Descripción
Al tratarse de una aplicación web pública que no requiere autenticación para facilitar el uso a los padres, la seguridad se desplaza por completo a la validación de la capa de transporte, sanitización en el backend y aislamiento de datos.

## Directrices Técnicas

### A. Sanitización y Validación Exhaustiva en el Backend (Defensa en Profundidad)
* **Principio de Desconfianza:** Nunca se debe confiar en las validaciones del lado del cliente (HTML5/JavaScript), ya que pueden ser omitidas modificando el DOM o interceptando la petición HTTP.
* **Validación de Tipos y Rangos:** El método `doPost(e)` en Google Apps Script debe implementar un esquema de validación estricto antes de interactuar con la planilla:
  * Verificar que los campos obligatorios de texto (`nombre`, `apellido`, `grado`) existan y no estén vacíos.
  * Validar el formato de correo electrónico mediante expresiones regulares (Regex).
  * Validar que el campo `cantidad` sea estrictamente un número entero dentro del rango permitido (1 a 5).
* **Prevención de Inyecciones de Código (XSS):** Para evitar que usuarios malintencionados inyecten scripts maliciosos en campos de texto libre como `comentarios`, los datos deben ser limpiados eliminando caracteres especiales o etiquetas HTML (`<script>`, `<div>`, etc.) antes de ser escritos en las celdas de la hoja de cálculo.

### B. Protección y Restricción del Endpoint de Apps Script
* **Filtrado de Métodos y Estructuras:** El endpoint web generado por Apps Script debe configurarse para procesar únicamente peticiones con el tipo de contenido (`Content-Type`) esperado: `application/json`. Cualquier estructura de datos anómala que no coincida con el modelo de la reserva debe ser rechazada inmediatamente con un código de respuesta HTTP de error.

### C. Gobierno y Privacidad de Datos en Google Drive
* **Aislamiento de Privacidad:** El libro de Google Sheets debe configurarse con permisos asimétricos estrictos:
  * **Pestaña "Productos":** Puede ser expuesta mediante el método `doGet(e)` en formato JSON para que el formulario la lee.
  * **Pestaña "Reservas":** Contiene Datos de Identificación Personal (PII) de alumnos y padres (nombres, cursos, correos). Esta pestaña **nunca** debe ser compartida públicamente. El acceso al Google Sheets de respaldo debe estar restringido exclusivamente a las cuentas de Google del personal administrativo autorizado del colegio.

### D. Seguridad en Control de Versiones (Git)
* **Archivos que NUNCA deben commitearse:**
  * `.clasprc.json` — Contiene tokens OAuth con acceso completo a la cuenta de Google (Sheets, Drive, Gmail). Si se expone, cualquier persona puede acceder a todos los datos del colegio.
  * `.clasp.json` — Expone el Script ID del proyecto, facilitando ataques dirigidos.
  * `.env` / `.env.*` — Variables de entorno con credenciales sensibles.
  * `*.key` / `*.pem` — Claves privadas y certificados SSL.
* **Protocolo de emergencia si se commiteó un secreto:**
  1. **Rotar credenciales inmediatamente** — Los bots escanean repositorios públicos en tiempo real.
  2. Remover del tracking: `git rm --cached <archivo>`
  3. Si el repo es público, limpiar historial con `git filter-repo` o BFG Repo-Cleaner.
  4. Verificar: `git check-ignore -v <archivo>` para confirmar que la regla funciona.
* **Gitignore global (recomendado):** Configurar `~/.gitignore_global` para archivos personales (IDE/OS) que aplica a todos los repositorios:
  ```bash
  git config --global core.excludesfile ~/.gitignore_global
  ```