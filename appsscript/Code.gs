/*
 * Copyright (c) 2025-2026 JM-Solutions
 * Todos los derechos reservados - Ver LICENSE para más detalles
 */

function doGet() {
  return HtmlService.createTemplateFromFile("index")
    .evaluate()
    .setTitle("Gestión de Biblioteca Escolar")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

// Configuración: Nombre de las hojas
const CATEGORIAS = [
  "MANUALES",
  "TECNOLOGICOS",
  "MATEMATICA",
  "HISTORIA",
  "GEOGRAFIA",
  "CIENTIFICOS",
  "DICCIONARIOS Y ENCICLOPEDIAS",
  "FABULAS Y LEYENDAS",
  "CUENTOS INFANTILES TRADICIONALES",
  "LIBROS ALBUM",
  "SEÑOS",
];

// Encabezados esperados
const HEADERS = [
  "CANTIDAD",
  "NOMBRE",
  "EDITORIAL",
  "GRADO",
  "PRÉSTAMO A:",
  "CANTIDAD PRESTADA",
  "FECHA DE PRÉSTAMO",
  "FECHA DE DEVOLUCIÓN",
  "DEVUELTO - SI O NO",
];

// Configuración de Correos (Dejar CORREO_NOTIFICACIONES vacío "" para desactivar)
const CORREO_NOTIFICACIONES = "biblioteca@colegio.edu.ar"; // Reemplazar por el correo real
const NOTIFICAR_DEVOLUCIONES = false; // Cambiar a true si desean recibir emails al devolver

/**
 * ========================================================
 * UTILIDADES DE SEGURIDAD (Defensa en Profundidad)
 * ========================================================
 */

// Elimina etiquetas HTML y caracteres peligrosos para evitar inyecciones XSS
function sanitizarInput(texto) {
  if (!texto) return "";
  return String(texto)
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

// Valida que el texto no esté vacío después de sanitizar
function validarRequerido(campo, nombreCampo) {
  const limpio = sanitizarInput(campo).trim();
  if (!limpio) {
    throw new Error(
      `El campo '${nombreCampo}' es obligatorio y no puede estar vacío.`,
    );
  }
  return limpio;
}

// Valida cantidades numéricas estrictas
function validarCantidad(cantidadStr) {
  const qty = parseInt(cantidadStr, 10);
  if (isNaN(qty) || qty < 1) {
    throw new Error("La cantidad debe ser un número entero mayor o igual a 1.");
  }
  return qty;
}

/**
 * ========================================================
 * OPERACIONES DE HOJAS DE CÁLCULO
 * ========================================================
 */

function inicializarHojas() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  CATEGORIAS.forEach((cat) => {
    let sheet = ss.getSheetByName(cat);
    if (!sheet) {
      sheet = ss.insertSheet(cat);
      sheet.appendRow(HEADERS);
      sheet.getRange("A1:I1").setFontWeight("bold");
    }
  });
}

function getSheet(sheetName) {
  const sanSheet = sanitizarInput(sheetName);
  if (!CATEGORIAS.includes(sanSheet)) {
    throw new Error(`Categoría inválida o no autorizada: ${sanSheet}`);
  }
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sanSheet);
  if (!sheet) {
    throw new Error(`La categoría "${sanSheet}" no existe en el documento.`);
  }
  return sheet;
}

/**
 * Registra un libro nuevo en la hoja maestra correspondiente.
 */
function registrarLibro(datos) {
  try {
    const hoja = getSheet(datos.categoria);

    // Sanitización y Validación Estricta
    const cantValida = validarCantidad(datos.cantidad);
    const nombreLimpio = validarRequerido(datos.nombre, "Título del Libro");
    const editorialLimpia = validarRequerido(
      datos.editorial,
      "Editorial / Autor",
    );

    hoja.appendRow([
      cantValida,
      nombreLimpio,
      editorialLimpia,
      "", // GRADO
      "", // PRÉSTAMO A
      "", // CANTIDAD PRESTADA
      "", // FECHA PRÉSTAMO
      "", // FECHA DEVOLUCIÓN
      "", // DEVUELTO
    ]);

    return {
      success: true,
      message: `Libro registrado en ${datos.categoria} exitosamente.`,
    };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

/**
 * Obtiene el inventario global.
 */
function obtenerInventario() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const inventario = [];

    CATEGORIAS.forEach((cat) => {
      const sheet = ss.getSheetByName(cat);
      if (sheet) {
        const datos = sheet.getDataRange().getValues();
        for (let i = 1; i < datos.length; i++) {
          const prestamoA = datos[i][4];
          const cantidadDisponible = parseInt(datos[i][0], 10) || 0;

          if (!prestamoA && cantidadDisponible > 0) {
            inventario.push({
              categoria: cat,
              fila: i + 1,
              nombre: datos[i][1],
              editorial: datos[i][2],
              disponibles: cantidadDisponible,
            });
          }
        }
      }
    });

    return { success: true, data: inventario };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

/**
 * Procesa un préstamo clonando la fila maestra.
 */
function procesarPrestamo(datos) {
  try {
    const sheet = getSheet(datos.categoria);

    // Validación de fila y cantidades
    const filaMaestra = parseInt(datos.fila_maestra, 10);
    if (isNaN(filaMaestra) || filaMaestra < 2)
      throw new Error("Fila maestra inválida.");

    const cantidadAPrestar = validarCantidad(datos.cantidad);
    const cantidadDisponible =
      parseInt(sheet.getRange(filaMaestra, 1).getValue(), 10) || 0;

    if (cantidadAPrestar > cantidadDisponible) {
      return {
        success: false,
        message:
          "No hay suficiente stock disponible para la cantidad solicitada.",
      };
    }

    // Sanitización
    const prestatarioLimpio = validarRequerido(datos.prestamo_a, "Prestar a");
    const gradoLimpio = validarRequerido(datos.grado, "Grado / Curso");
    const fechaEsperadaLimpia = sanitizarInput(datos.fecha_devolucion_esperada);

    const nombreLibro = sheet.getRange(filaMaestra, 2).getValue();
    const editorial = sheet.getRange(filaMaestra, 3).getValue();
    const fechaActual = new Date().toLocaleDateString("es-AR");

    // 1. Descontar cantidad en la fila maestra
    sheet
      .getRange(filaMaestra, 1)
      .setValue(cantidadDisponible - cantidadAPrestar);

    // 2. Clonar fila
    sheet.appendRow([
      "",
      nombreLibro,
      editorial,
      gradoLimpio,
      prestatarioLimpio,
      cantidadAPrestar,
      fechaActual,
      fechaEsperadaLimpia,
      "NO",
    ]);

    // 3. Enviar notificación por correo
    if (CORREO_NOTIFICACIONES) {
      try {
        MailApp.sendEmail({
          to: CORREO_NOTIFICACIONES,
          subject: `📚 Nuevo Préstamo: ${nombreLibro}`,
          htmlBody: `<div style="font-family: sans-serif; color: #333;">
            <h2 style="color: #1A538A;">Registro de Préstamo</h2>
            <p>Se ha retirado un ejemplar de la biblioteca.</p>
            <ul>
              <li><strong>Libro:</strong> ${nombreLibro} (${editorial})</li>
              <li><strong>Categoría:</strong> ${datos.categoria}</li>
              <li><strong>Prestatario:</strong> ${prestatarioLimpio} (${gradoLimpio})</li>
              <li><strong>Cantidad:</strong> ${cantidadAPrestar}</li>
              <li><strong>Devolución Esperada:</strong> ${fechaEsperadaLimpia}</li>
            </ul>
          </div>`,
        });
      } catch (err) {
        console.error("No se pudo enviar el correo: " + err);
      }
    }

    return {
      success: true,
      message: "Préstamo registrado y fila clonada correctamente.",
    };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

/**
 * Obtiene los préstamos activos.
 */
function obtenerPrestamosActivos() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const activos = [];

    CATEGORIAS.forEach((cat) => {
      const sheet = ss.getSheetByName(cat);
      if (sheet) {
        const datos = sheet.getDataRange().getValues();
        for (let i = 1; i < datos.length; i++) {
          const prestamoA = datos[i][4];
          const devuelto = datos[i][8];

          if (prestamoA && devuelto === "NO") {
            activos.push({
              categoria: cat,
              fila: i + 1,
              nombre_libro: datos[i][1],
              grado: datos[i][3],
              prestamo_a: datos[i][4],
              cantidad: datos[i][5],
              fecha_prestamo: datos[i][6],
              fecha_devolucion: datos[i][7],
            });
          }
        }
      }
    });

    return { success: true, data: activos };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

/**
 * Procesa devolución y devuelve stock.
 */
function procesarDevolucion(datos) {
  try {
    const sheet = getSheet(datos.categoria);
    const filaPrestamo = parseInt(datos.fila, 10);
    if (isNaN(filaPrestamo) || filaPrestamo < 2)
      throw new Error("Fila de préstamo inválida.");

    const devueltoActual = sheet.getRange(filaPrestamo, 9).getValue();
    if (devueltoActual === "SI") {
      return {
        success: false,
        message: "Este préstamo ya fue devuelto previamente.",
      };
    }

    sheet.getRange(filaPrestamo, 9).setValue("SI");

    const nombreLibro = sheet.getRange(filaPrestamo, 2).getValue();
    const cantidadDevuelta =
      parseInt(sheet.getRange(filaPrestamo, 6).getValue(), 10) || 1;
    const datosHoja = sheet.getDataRange().getValues();
    let masterRowIndex = -1;

    for (let i = 1; i < datosHoja.length; i++) {
      if (datosHoja[i][1] === nombreLibro && !datosHoja[i][4]) {
        masterRowIndex = i + 1;
        break;
      }
    }

    if (masterRowIndex !== -1) {
      const stockActual =
        parseInt(sheet.getRange(masterRowIndex, 1).getValue(), 10) || 0;
      sheet
        .getRange(masterRowIndex, 1)
        .setValue(stockActual + cantidadDevuelta);
    } else {
      const editorial = sheet.getRange(filaPrestamo, 3).getValue();
      sheet.appendRow([
        cantidadDevuelta,
        nombreLibro,
        editorial,
        "",
        "",
        "",
        "",
        "",
        "",
      ]);
    }

    // Notificación por correo de devolución
    if (CORREO_NOTIFICACIONES && NOTIFICAR_DEVOLUCIONES) {
      try {
        const prestatario = sheet.getRange(filaPrestamo, 5).getValue();
        MailApp.sendEmail({
          to: CORREO_NOTIFICACIONES,
          subject: `✅ Devolución: ${nombreLibro}`,
          htmlBody: `<div style="font-family: sans-serif; color: #333;">
            <h2 style="color: #66BB21;">Libro Devuelto</h2>
            <p>Se ha restituido stock al inventario.</p>
            <ul>
              <li><strong>Libro:</strong> ${nombreLibro}</li>
              <li><strong>Devuelto por:</strong> ${prestatario}</li>
              <li><strong>Cantidad Devuelta:</strong> ${cantidadDevuelta}</li>
            </ul>
          </div>`,
        });
      } catch (err) {
        console.error("No se pudo enviar el correo: " + err);
      }
    }

    return {
      success: true,
      message: "Devolución procesada con éxito y stock restituido.",
    };
  } catch (e) {
    return { success: false, message: e.message };
  }
}
