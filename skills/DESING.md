# DESIGN.md

## Identidad Visual

Este archivo adapta el diseño base a la siguiente paleta institucional.

### Colores

| Token                    | Hex       | Uso                |
| ------------------------ | --------- | ------------------ |
| `{colors.primary}`       | `#1A538A` | Azul institucional |
| `{colors.primary-light}` | `#70C5F2` | Fondos y hero      |
| `{colors.success}`       | `#66BB21` | Confirmaciones     |
| `{colors.danger}`        | `#E52421` | Alertas            |
| `{colors.warning}`       | `#F8D12F` | Acentos            |
| `{colors.text}`          | `#0F1212` | Texto              |

## Hero

Background:

```css
linear-gradient(180deg,#70C5F2 0%,#FFFFFF 100%)
```

Título: `#1A538A`

Subtítulo: `#0F1212`

## Botones

### Primario

- Fondo: `#1A538A`
- Texto: `#FFFFFF`
- Radius: `9999px`

### Secundario

- Fondo: transparente
- Borde: `#1A538A`
- Texto: `#1A538A`

### Success

- Fondo: `#66BB21`

### Warning

- Fondo: `#F8D12F`

### Danger

- Fondo: `#E52421`

## Cards

- Fondo: `#FFFFFF`
- Borde: `#D9E8F3`
- Radius: `12px`
- Shadow: `0 4px 12px rgba(26,83,138,.1)`

## Inputs

Normal: borde `#D9E8F3`

Focus: borde `#1A538A`

Error: borde `#E52421`

## Footer

- Fondo: `#1A538A`
- Texto: `#FFFFFF`
- Links: `#70C5F2`

## Do

- Usar el azul como color principal.
- Reservar verde para éxito.
- Reservar rojo para errores.
- Usar amarillo sólo como acento.

## Don't

- No usar rojo como color principal.
- No saturar con amarillo.
- No usar verde en títulos.
