# Skill 2: Gestión de Estado y Asincronía en el Frontend (JavaScript Vanilla)

## Descripción
Dado que el catálogo de prendas y las reglas de negocio (talles y campos de medida obligatorios) se configuran dinámicamente desde el backend, la interfaz de usuario debe reaccionar de forma asíncrona y transparente.

## Directrices Técnicas

### A. Consumo de APIs Asíncronas mediante Fetch
* **Estrategia No-Bloqueante:** Uso intensivo de `Fetch API` combinado con la sintaxis moderna `async/await` para gestionar la comunicación bidireccional con el *Apps_Script_Endpoint*.
* **Manejo del Ciclo de Vida de la Interfaz:**
  * **Fase de Inicialización:** Al cargar el DOM, el formulario ejecuta una petición asíncrona HTTP GET. Mientras espera la respuesta del catálogo, el código debe inyectar un estado visual de carga (*loading spinner*) y mantener deshabilitados los selectores de prendas.
  * **Fase de Renderizado Dinámico:** Tras recibir el JSON del catálogo, el script de frontend debe parsear el objeto y construir dinámicamente los elementos de interfaz necesarios (`<option>` para talles, y etiquetas/entradas numéricas específicas para los centímetros de las medidas asociadas).

### B. Control de Concurrencia y Envíos Duplicados (Idempotencia en UI)
* **Prevención de Doble Clic:** Al momento de hacer clic en "Enviar Reserva", el frontend debe ejecutar inmediatamente una rutina que deshabilite el botón de envío (`button.disabled = true`) y muestre un indicador de procesamiento. Esto evita que retrasos en la red de hasta 10 segundos motiven al usuario a presionar el botón repetidamente, lo que generaría registros duplicados en el Google Sheets.