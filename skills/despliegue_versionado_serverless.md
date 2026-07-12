# Skill 4: Despliegue, Versionado y Entornos en Arquitecturas Serverless

## Descripción
Trabajar con Google Apps Script requiere una disciplina estricta en el control de lanzamientos debido a la forma en que Google compila y expone sus URLs web.

## Directrices Técnicas

### A. Separación de Entornos (Desarrollo vs. Producción)
* **Modo de Pruebas (/dev):** Durante el desarrollo técnico, modificaciones en el diseño o correcciones de bugs, se debe utilizar exclusivamente la URL de prueba provista por el editor de Apps Script (que finaliza con `/dev`). Esta URL ejecuta siempre la última línea de código guardada en el editor y solo es accesible por el desarrollador.
* **Modo de Producción (/exec):** Corresponde a la URL definitiva compartida con el colegio y los padres (finaliza con `/exec`). Esta URL apunta de forma inmutable a una versión de despliegue congelada.

### B. Gestión de Despliegues (Deployments)
* **Regla de Oro de Actualización:** Cualquier cambio en el código de Apps Script (por ejemplo, alterar cómo lee las columnas de la pestaña "Productos") no tendrá efecto en el formulario de los padres a menos que se realice un **Nuevo Despliegue** (Nueva Versión).
* El desarrollador debe dominar el flujo de trabajo de la plataforma: *Administrar despliegues -> Editar despliegue activo -> Incrementar versión*, asegurando que la URL principal de producción (`/exec`) permanezca idéntica y operativa, mitigando por completo caídas del servicio durante horas escolares.

### C. Archivos de Configuración de clasp
* **`.clasp.json`** — Archivo de configuración del proyecto. Contiene el `scriptId` que vincula el directorio local con el proyecto de Apps Script en Google. Debe excluirse del repositorio mediante `.gitignore` para no exponer el ID del proyecto.
* **`.clasprc.json`** — Credenciales OAuth generadas por `clasp login`. Contienen tokens con acceso completo a la cuenta de Google. **NUNCA debe commitearse**. Si se expone, ejecutar `clasp logout` + `clasp login` para rotar tokens.
* **`.claspignore`** — Define qué archivos se excluyen de `clasp push` (similar a `.gitignore`). Por defecto, clasp solo sincroniza archivos `.gs`, `.js`, `.ts`, `.html` y `appsscript.json`. Ejemplo:
  ```text
  **/**
  !appsscript.json
  !**/*.gs
  !**/*.js
  !**/*.ts
  !**/*.html
  .git/**
  node_modules/**
  ```
* **Verificación de seguridad**: Antes de cualquier commit, confirmar que `.clasprc.json` y `.clasp.json` están en `.gitignore`:
  ```bash
  git check-ignore -v .clasprc.json .clasp.json
  ```