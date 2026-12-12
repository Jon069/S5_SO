# UI Kit - SICRA

Librería de componentes en CSS3 puro. Actividad 5, Desarrollo de Sistemas Informáticos (UTM).

## Uso
1. Enlaza la hoja de estilos en el `<head>`: `<link rel="stylesheet" href="style.css">`
2. Abre `index.html` para ver todos los componentes.

## Componentes
| Componente | Clases |
|---|---|
| Botones | `.btn` + `.btn-primary` / `.btn-secondary` / `.btn-danger` |
| Formularios | `.form-group`, `.form-label`, `.form-control` (input y select) |
| Tarjetas | `.card`, `.card-img`, `.card-body`, `.card-title`, `.card-text`, `.card-footer` |
| Badges de urgencia | `.badge` + `.badge-alta` / `.badge-media` / `.badge-baja` |
| Badges de estado | `.badge` + `.badge-reportado` / `.badge-en-rescate` / `.badge-veterinaria` / `.badge-disponible` / `.badge-adoptado` |

## Variables (`:root`)
Colores (`--color-primary`, `--color-danger`, etc.), tipografía (`--font-base`), espaciado (`--space-*`), `--radius` y sombras. Para cambiar la identidad visual, edita solo ese bloque.

## Accesibilidad
Foco visible en botones y campos, contraste de texto adecuado, etiquetas `<label>` asociadas y respeto a `prefers-reduced-motion`.
