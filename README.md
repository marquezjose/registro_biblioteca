# Gestión de Biblioteca Escolar

[![Licencia](https://img.shields.io/badge/Licencia-Private%20%7C%20JM--Solutions-red)](#licencia)
[![Plataforma](https://img.shields.io/badge/Plataforma-Google%20Apps%20Script-yellow)](https://script.google.com)
[![Estado](https://img.shields.io/badge/Estado-Producci%C3%B3n-brightgreen)](#)

Sistema serverless de gestión bibliotecaria construido sobre **Google Apps Script** y **Google Sheets**. Diseñado para escuelas que necesitan una solución gratuita, sin infraestructura y lista para usar.

---

## Índice

- [Descripción General](#descripción-general)
- [Arquitectura](#arquitectura)
- [Modelo de Datos](#modelo-de-datos)
- [Flujos del Sistema](#flujos-del-sistema)
- [Tecnologías](#tecnologías)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Despliegue](#despliegue)
- [Documentación](#documentación)
- [Licencia](#licencia)

---

## Descripción General

El sistema permite a bibliotecarios escolares realizar tres operaciones fundamentales sin depender de software propietario ni servidores:

| Operación | Descripción |
|-----------|-------------|
| **Carga de Libros** | Registrar nuevos ejemplares en 11 categorías predefinidas |
| **Préstamos** | Prestar ejemplares descontando stock y registrando al responsable |
| **Devoluciones** | Procesar devoluciones reponiendo el stock automáticamente |

---

## Arquitectura

```mermaid
graph TB
    subgraph Usuario
        A[Navegador Web]
    end

    subgraph "Google Apps Script"
        B[Frontend SPA<br/>HTML + CSS + JS]
        C[Backend<br/>Code.gs]
    end

    subgraph "Google Workspace"
        D[Google Sheets<br/>11 pestañas de categorías]
        E[MailApp<br/>Notificaciones]
    end

    A <-->|HTTP / google.script.run| B
    B <-->|google.script.run| C
    C <-->|SpreadsheetApp| D
    C --->|MailApp| E
```

### Principios de Arquitectura

```mermaid
graph LR
    P1[Costo Cero] --> P2[Sin Servidores]
    P2 --> P3[Sin Dependencias]
    P3 --> P4[Despliegue Sencillo]
    P4 --> P5[Mantenimiento Mínimo]
```

---

## Modelo de Datos

El sistema utiliza un esquema **plano de clonación de filas** sobre Google Sheets, sin base de datos relacional:

```mermaid
erDiagram
    CATEGORIA ||--o{ LIBRO : contiene
    LIBRO ||--o{ PRESTAMO : genera

    CATEGORIA {
        string nombre "MANUALES, MATEMATICA, ..."
    }

    LIBRO {
        int cantidad "Stock total"
        string nombre "Título del libro"
        string editorial
        string grado "Nivel educativo"
        string prestamo_a "NULL en fila maestra"
        int cantidad_prestada
        date fecha_prestamo
        date fecha_devolucion
        string devuelto "SI/NO"
    }

    PRESTAMO {
        string responsable
        string grado
        int cantidad
        date fecha_prestamo
        date fecha_devolucion
    }
```

### Esquema de Columnas

Cada pestaña de categoría contiene 9 columnas:

| # | Columna | Descripción |
|---|---------|-------------|
| 1 | `CANTIDAD` | Stock total del libro |
| 2 | `NOMBRE` | Título del libro |
| 3 | `EDITORIAL` | Editorial |
| 4 | `GRADO` | Nivel educativo al que apunta |
| 5 | `PRESTAMO A:` | Responsable del préstamo |
| 6 | `CANTIDAD PRESTADA` | Ejemplares prestados |
| 7 | `FECHA DE PRESTAMO` | Fecha del préstamo |
| 8 | `FECHA DE DEVOLUCION` | Fecha de devolución |
| 9 | `DEVUELTO - SI O NO` | Estado del préstamo |

---

## Flujos del Sistema

### Préstamo

```mermaid
sequenceDiagram
    actor Usuario
    participant Frontend
    participant Backend as Code.gs
    participant Sheets as Google Sheets

    Usuario->>Frontend: Selecciona libro y cantidad
    Frontend->>Backend: realizarPrestamo(categoria, fila, datos)
    Backend->>Sheets: Lee fila maestra
    Backend->>Sheets: Desc incrementa cantidad
    Backend->>Sheets: Clona fila con datos del préstamo
    Backend->>Sheets: Registra fecha
    Backend-->>Usuario: Envía correo de notificación (opcional)
    Backend-->>Frontend: resultado.ok
    Frontend-->>Usuario: Confirmación visual
```

### Devolución

```mermaid
sequenceDiagram
    actor Usuario
    participant Frontend
    participant Backend as Code.gs
    participant Sheets as Google Sheets

    Usuario->>Frontend: Selecciona préstamo activo
    Frontend->>Backend: realizarDevolucion(categoria, filaPrestamo, filaMaestra)
    Backend->>Sheets: Marca "DEVUELTO = SI"
    Backend->>Sheets: Registra fecha de devolución
    Backend->>Sheets: Restaura cantidad a fila maestra
    Backend-->>Frontend: resultado.ok
    Frontend-->>Usuario: Confirmación visual
```

---

## Tecnologías

```mermaid
mindmap
  root((Biblioteca Escolar))
    Plataforma
      Google Apps Script
      Google Sheets
      Google MailApp
    Frontend
      HTML5
      CSS3 Vanilla
      JavaScript Vanilla
      Inter Font
    Backend
      Google Apps Script
      API google.script.run
    Seguridad
      Prevención XSS
      Validación de entradas
      Anti-doble envío
      Indicador de carga
```

---

## Estructura del Proyecto

```
registro_biblioteca/
├── .gitignore                   # Reglas de exclusión para control de versiones
├── appsscript/                  # Código fuente de la aplicación
│   ├── Code.gs                  # Backend (lógica de negocio y datos)
│   ├── index.html               # Plantilla SPA principal
│   ├── script.js.html           # Lógica del frontend
│   └── style.css.html           # Sistema de diseño visual
├── assets/                      # Recursos gráficos
│   ├── Logo-LL.jpeg
│   ├── agregar_libro.png
│   ├── background_biblioteca.png
│   ├── devolver_libro.png
│   └── prestar_libro.png
├── docs/                        # Documentación del proyecto
│   ├── guia_desarrollador.md    # Guía técnica para desarrolladores
│   ├── guia_despliegue.md       # Instrucciones de despliegue
│   ├── implementacion_escuela.md# Guía no técnica para la escuela
│   ├── manual_pruebas.md        # Manual de pruebas QA
│   ├── manual_uso.md            # Manual de usuario final
│   └── mejoras_futuras.md       # Mejoras planificadas
├── skills/                      # Conocimientos reutilizables
│   ├── 03_modelado_datos_json.md
│   ├── DESING.md
│   ├── despliegue_versionado_serverless.md
│   ├── gestion_estado_asincronia.md
│   └── seguridad_mitigacion_riesgos.md
└── specs/                       # Especificaciones del proyecto
    ├── desing.md
    ├── requirements.md
    └── tasks.md
```

---

## Despliegue

El proyecto se despliega como una **App Web** de Google Apps Script en dos entornos:

```mermaid
graph LR
    A[Código Fuente] -->|clasp push| B[Google Apps Script]
    B -->|Publicar /dev| C[Entorno de Pruebas]
    B -->|Publicar /exec| D[Entorno de Producción]
    C -.->|Validación| D
```

### Requisitos

- Una cuenta de Google Workspace (gratuita o empresarial)
- Acceso a [script.google.com](https://script.google.com)
- (Opcional) CLI `@google/clasp` para despliegue automatizado

### Pasos Rápidos

1. Crear un proyecto en [Google Apps Script](https://script.google.com)
2. Copiar el contenido de `appsscript/` a los archivos correspondientes
3. Ejecutar la función `inicializarHojas()` para crear las pestañas
4. Publicar como App Web (ejecutándose como quien accede a la aplicación)
5. Probar en `/dev` y promover a `/exec`

> Para instrucciones detalladas, consultar [`docs/guia_despliegue.md`](docs/guia_despliegue.md).

---

## Documentación

| Documento | Descripción |
|-----------|-------------|
| [`docs/manual_uso.md`](docs/manual_uso.md) | Guía de uso diario para bibliotecarios |
| [`docs/guia_desarrollador.md`](docs/guia_desarrollador.md) | Decisiones arquitectónicas y patrones |
| [`docs/guia_despliegue.md`](docs/guia_despliegue.md) | Instrucciones de publicación |
| [`docs/implementacion_escuela.md`](docs/implementacion_escuela.md) | Configuración para personal no técnico |
| [`docs/manual_pruebas.md`](docs/manual_pruebas.md) | Escenarios de prueba QA |
| [`docs/mejoras_futuras.md`](docs/mejoras_futuras.md) | Hoja de ruta de funcionalidades |

---

## Licencia

**© 2025-2026 JM-Solutions. Todos los derechos reservados.**

Este proyecto y todo su código fuente son propiedad exclusiva de **JM-Solutions**.
Se prohíbe la reproducción, distribución o modificación sin autorización expresa y por escrito.

Ver el archivo [`LICENSE`](LICENSE) para más detalles.

---

<p align="center">
  <sub>Desarrollado por <strong>JM-Solutions</strong> · Gestión inteligente para bibliotecas escolares</sub>
</p>
