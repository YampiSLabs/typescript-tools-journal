# DESIGN.md — typescript-tools-journal

## Dirección visual

- **Estilo**: Moderno, oscuro, técnico, elegante. Inspirado en dashboards de desarrollo (Vercel, Linear, Railway) pero simplificado.
- **Personalidad**: "Terminal meets magazine". Legible como documentación técnica, visualmente pulido como producto moderno.
- **No genérico**: Nada de plantilla de blog estándar. Sin cards blancas con sombra suave. Esto es para desarrolladores.

## Paleta de colores

| Token | Hex | Uso |
|-------|-----|-----|
| `--bg-primary` | `#0a0a0b` | Fondo principal (near-black) |
| `--bg-secondary` | `#111114` | Fondo de cards |
| `--bg-tertiary` | `#1a1a20` | Fondo de inputs, badges |
| `--border` | `#2a2a35` | Bordes sutiles |
| `--text-primary` | `#e4e4ec` | Texto principal |
| `--text-secondary` | `#9898a8` | Texto secundario |
| `--text-muted` | `#686878` | Texto terciario |
| `--accent` | `#6c5ce7` | Acento principal (morado eléctrico) |
| `--accent-hover` | `#7d6ff0` | Hover de acento |
| `--success` | `#00d2a0` | Status "published" |
| `--warning` | `#f0a040` | Status "draft" |
| `--error` | `#ff5c5c` | Errores, status "archived" |
| `--star` | `#ffd700` | Estrellas de rating |

## Tipografía

- **Principal**: Inter (Google Fonts, weight 400/500/600/700)
- **Código/Mono**: JetBrains Mono (Google Fonts, weight 400/500) — solo para bloques de código en body Markdown
- **Escala**: Tailwind defaults (text-sm, text-base, text-lg, text-xl, text-2xl, text-3xl)

## Layout

```
┌─────────────────────────────────────────────┐
│  HEADER: logo + título + descripción        │
├─────────────────────────────────────────────┤
│  TOOLBAR: SearchBar + FilterBar             │
│  [🔍 Buscar...] [Categoría ▼] [Tag ▼] ...  │
├─────────────────────────────────────────────┤
│  GRID de CARDS (2 cols desktop, 1 mobile)   │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐    │
│  │ Card 1   │ │ Card 2   │ │ Card 3   │    │
│  │ ──────── │ │ ──────── │ │ ──────── │    │
│  │ tags...  │ │ tags...  │ │ tags...  │    │
│  └──────────┘ └──────────┘ └──────────┘    │
├─────────────────────────────────────────────┤
│  FOOTER: sutil, copyright, repo link        │
└─────────────────────────────────────────────┘
```

## Componentes principales

### Card
- **Estado colapsado (default)**: Title, date, summary (2 líneas máx), rating stars, status badge, tags en fila. Click expande.
- **Estado expandido**: Body renderizado como Markdown, lessons como lista, links como enlaces externos. Click colapsa.
- **Hover**: Borde cambia de `--border` a `--accent` con transición suave.
- **Transiciones**: Solo `transition-colors duration-200` en borde. Sin animaciones complejas.

### SearchBar
- Input con icono de lupa (emoji 🔍 o SVG inline simple).
- Placeholder: "Buscar por título, resumen o etiqueta..."
- Debounced a 300ms para evitar re-renders excesivos.
- Clear button (✕) cuando hay texto.

### FilterBar
- Chips/pills horizontales para filtros activos.
- Dropdown (CSS-only, sin librería) para cada grupo de filtro: Categoría, Rating, Status.
- Tags: lista clickeable de tags únicos extraídos de todas las entradas.
- Filtros combinables (AND lógico entre grupos).
- "Limpiar filtros" cuando hay filtros activos.

### TagBadge
- Pill pequeña (`px-2 py-0.5 rounded-full text-xs`) con color de acento atenuado.
- Clickable (activa filtro por ese tag).

### StatusBadge
- Punto + texto: `● Publicado` (verde), `● Borrador` (ámbar), `● Archivado` (rojo).

### RatingStars
- 5 estrellas, rellenas o vacías según valor.
- Color `--star` (#ffd700).
- Solo visualización, no interactivas (v1 read-only).

### EmptyState
- Ilustración sutil (emoji grande o SVG simple).
- Mensaje: "No hay entradas que mostrar."
- Submensaje contextual:
  - Si hay filtros: "Prueba a limpiar los filtros."
  - Si no hay entradas en JSON: "Añade entradas a src/data/entries.json y haz deploy."

### ErrorBoundary
- Catches errors de renderizado.
- Muestra mensaje amigable: "Algo salió mal al cargar el journal."
- Botón "Reintentar" que recarga la página.
- En desarrollo, muestra el stack trace.

## Responsive

| Breakpoint | Ancho | Layout |
|-----------|-------|--------|
| Mobile | < 640px | 1 columna, toolbar stacked vertical, cards full-width |
| Tablet | 640-1024px | 1 columna, toolbar horizontal, cards full-width |
| Desktop | ≥ 1024px | 2 columnas, toolbar horizontal con filtros expandidos |

## Accesibilidad

- Labels en inputs (sr-only si es necesario, pero visibles preferiblemente).
- Contraste WCAG AA: texto primario sobre fondo oscuro cumple (ratio > 4.5:1).
- Focus visible en todos los elementos interactivos (ring-2 ring-accent).
- Roles ARIA básicos: `role="search"` en SearchBar, `role="list"` en grid de cards.
- Navegación por teclado: Tab entre cards, Enter para expandir/colapsar.
