# Skill 3: Modelado de Datos No-Relacionales (Estructuración JSON)

## Descripción
La solución intermedia requiere actuar como un puente entre una interfaz rica y dinámica (orientada a objetos y colecciones) y un almacenamiento plano estructurado en filas y columnas (orientado a planillas).

## Directrices Técnicas

### A. Estructura de Intercambio (Payload JSON)
El formulario web encapsula los datos de una reserva compleja —donde un padre puede pedir múltiples prendas diferentes en una sola transacción— en un objeto JSON anidado estructurado de la siguiente forma:

```json
{
  "id_reserva": "RES-20260626-1705",
  "fecha_hora": "2026-06-26T17:05:00.000Z",
  "alumno": {
    "nombre": "Juan",
    "apellido": "Pérez",
    "grado": "4to Grado A"
  },
  "responsable": {
    "nombre_completo": "José Pérez",
    "email": "jose.perez@email.com"
  },
  "prendas_reservadas": [
    {
      "prenda": "Remera",
      "talle": "10",
      "cantidad": 2,
      "medidas": {
        "contorno_de_pecho": 72,
        "largo_de_espalda": 55
      }
    },
    {
      "prenda": "Pantalón largo",
      "talle": "12",
      "cantidad": 1,
      "medidas": {
        "contorno_de_cintura": 64,
        "largo_de_pierna": 80
      }
    }
  ],
  "comentarios": "Por favor, entregar antes del inicio del invierno."
}