# Guía de Despliegue (Deployment)

Este documento detalla el procedimiento técnico para llevar el código fuente a producción dentro del ecosistema de Google Apps Script.

## Entornos de Trabajo (Modo Servidor)

Google Apps Script maneja las Web Apps mediante versiones y despliegues. Es imperativo respetar esta arquitectura:

1. **Entorno DEV (`/dev`)**: 
   - Es la URL de prueba.
   - Refleja instantáneamente cualquier cambio que se guarde en el editor de código.
   - Solo es accesible por el desarrollador/propietario del script.
   - **Uso**: Para probar nuevas lógicas (ej. agregar un nuevo campo al formulario) antes de publicarlo.

2. **Entorno EXEC (`/exec`)**:
   - Es la URL pública de producción.
   - Está vinculada a una "Versión" estática y congelada del código.
   - Si guardas cambios en el editor, **NO** impactarán en el `/exec` hasta que generes un nuevo despliegue versionado.
   - **Uso**: Es el link que utilizan los usuarios finales (bibliotecarios y docentes).

## Método 1: Despliegue Manual (Editor Web)

1. Abrir el proyecto de Apps Script vinculado al Google Sheets.
2. Hacer clic en el botón superior derecho **Implementar** > **Nueva implementación**.
3. Tipo de selección (ícono ⚙️): **Aplicación Web**.
4. **Ejecutar como**: Elegir "El usuario que accede a la aplicación web" (si se requiere auditoría y todos tienen cuenta de Google) o "Yo" (si se requiere que funcione sin pedirle login a los usuarios). Para la biblioteca, recomendamos "Yo" para evitar fricciones.
5. **Quién tiene acceso**: "Cualquier persona" o "Cualquier persona del dominio".
6. Clic en **Implementar**.
7. Guardar la URL proporcionada.

### Actualizar una versión existente
Si se hicieron cambios en el código y se desea que impacten en la URL pública sin cambiar el enlace:
1. **Implementar** > **Administrar implementaciones**.
2. Seleccionar la implementación activa.
3. Clic en el ícono del **Lápiz** (Editar).
4. En el desplegable de **Versión**, cambiar a **Nueva versión**.
5. Clic en **Implementar**.

## Método 2: Despliegue mediante CLI (`clasp`)

Si cuentas con Node.js y la CLI oficial de Google (`@google/clasp`), el flujo de trabajo es el siguiente:

1. **Autenticación**:
   ```bash
   clasp login
   ```
2. **Crear o Clonar Proyecto**:
   Si el proyecto ya existe, extrae su Script ID de la URL y clónalo:
   ```bash
   clasp clone "SCRIPT_ID"
   ```
3. **Subir los Archivos** (Push):
   Desde la carpeta local donde se encuentran `Code.gs` y los `.html`:
   ```bash
   clasp push
   ```
4. **Generar Nueva Versión y Desplegar** (Deploy):
   ```bash
   clasp version "Agregada nueva funcionalidad"
   clasp deploy -V [VERSION_NUMBER] -i [DEPLOYMENT_ID]
   ```
*(Nota: Para actualizar el `/exec` existente, debes proveer el Deployment ID actual).*

> **⚠️ Seguridad**: Después de ejecutar `clasp login`, se genera el archivo `.clasprc.json` 
> en la raíz del proyecto. Este archivo contiene tokens OAuth que otorgan acceso completo 
> a tu cuenta de Google (Sheets, Drive, Gmail). **NUNCA debe commitearse al repositorio**.
> 
> Verificar que `.gitignore` excluye `.clasprc.json` antes de cualquier commit:
> ```bash
> git check-ignore -v .clasprc.json
> ```
> 
> Si accidentalmente se commiteó, asumir que las credenciales están comprometidas y 
> ejecutar `clasp logout` + `clasp login` para rotar los tokens.
