# Prompt para Gemini CLI — Documentación de Componentes y README

## Objetivo

Generar documentación exhaustiva del proyecto `typescript-tools-journal`, incluyendo:
1. Análisis de todos los componentes y su funcionalidad
2. Capturas de pantalla de la UI (usando Playwright o similar)
3. Mejora/elaboración del README.md

---

## Prompt para Gemini CLI

Copia y pega esto en tu terminal con Gemini CLI:

```
Eres un ingeniero de documentación senior especializado en proyectos React/TypeScript. Tu tarea es documentar completamente el proyecto `typescript-tools-journal` que encontrarás en la carpeta actual.

## Proyecto: typescript-tools-journal

### Stack técnico
- React 18 + TypeScript 5 (strict mode)
- Vite 5 (bundler)
- Tailwind CSS 3
- Vitest + @testing-library/react (testing)
- Lucide React (iconos)
- Aplicación 100% estática, sin backend
- Datos persistidos en localStorage (JSON como seed)

### Estructura del proyecto
```
src/
├── components/
│   ├── Card.tsx         # Tarjeta de entrada expandible
│   ├── SearchBar.tsx    # Barra de búsqueda
│   ├── FilterBar.tsx    # Filtros por categoría, tags, rating, status
│   ├── EmptyState.tsx   # Estado vacío
│   ├── EntryForm.tsx    # Formulario modal crear/editar
│   ├── TagBadge.tsx     # Badge de etiqueta
│   ├── StatusBadge.tsx  # Badge de estado
│   ├── RatingStars.tsx  # Estrellas de rating
│   └── ErrorBoundary.tsx
├── lib/
│   └── entries.ts       # CRUD operations y localStorage
├── types/
│   └── journal.ts       # Tipos TypeScript
├── data/
│   └── entries.json     # Datos seed
├── App.tsx              # Componente principal
└── index.css            # Estilos globales
```

### Paleta de diseño
- Fondo principal: #0a0a0b
- Fondo cards: #111114
- Acento: #6c5ce7 (morado)
- Texto principal: #e4e4ec

## Tu tarea

### 1. Analiza cada componente

Para cada componente en `src/components/`:
- Lee el código fuente completo
- Identifica las props que acepta
- Documenta su comportamiento
- Anota los estados (hover, expandido, etc.)
- Describe cómo interactúa con otros componentes

Genera documentación en Markdown para cada uno con este formato:

```markdown
## [NombreComponente]

**Archivo:** `src/components/[NombreComponente].tsx`
**Props:** [lista de props con tipos]
**Descripción:** [explicación clara]

### Estados
- **Default:** [descripción]
- **Hover:** [descripción]
- **Disabled:** [si aplica]
- **Expanded:** [si aplica]

### Uso
```tsx
<[NombreComponente] [props] />
```

### Interacciones
- [lista de eventos y callbacks]
```

### 2. Capturas de pantalla

Instala Playwright si no lo tienes:
```bash
npm install -D @playwright/test
npx playwright install chromium
```

Ejecuta el dev server:
```bash
npm run dev
```

Luego usa Playwright para capturar cada vista/componente principal:
- Header completo
- Card en estado colapsado
- Card en estado expandido
- Formulario de creación/edición
- EmptyState
- Filtros activos

Guarda las capturas en `docs/screenshots/` con nombres descriptivos.

### 3. Mejora el README.md

El README actual es básico. Analízalo y:
1. Mejora la descripción del proyecto
2. Añade una sección de "Vista previa" con las capturas
3. Documenta las features principales con más detalle
4. Añade una sección de "Arquitectura" explicando el flujo de datos
5. Mejora las instrucciones de uso
6. Añade sección de "Contribución" o "Development"
7. Añade badges relevantes (build, tests, etc.)

### 4. Genera un SPEC.md

Crea un archivo `SPEC.md` completo con:
- Resumen del proyecto
- Decisiones de diseño
- API de componentes
- Decisiones técnicas y alternativas consideradas
- Limitaciones conocidas

## Formato de entrega

Al final, proporciona:
1. Un archivo `docs/components.md` con toda la documentación de componentes
2. Las capturas en `docs/screenshots/`
3. El README.md mejorado
4. El SPEC.md nuevo

## Importante

- Sé exhaustivo pero conciso
- Usa español para la documentación (el proyecto es en español)
- Prioriza claridad sobre extensión
- Si algo no está claro en el código, pregúntame
```

---

## Alternativa: Prompt simplificado si no quieres tanta estructura

Si prefieres algo más directo:

```
Analiza el proyecto en esta carpeta (typescript-tools-journal) y genera:

1. Documentación de cada componente React en `docs/components.md`
2. Capturas de pantalla de la app usando Playwright (guarda en `docs/screenshots/`)
3. README.md mejorado y más completo
4. SPEC.md con la especificación técnica

Stack: React + TypeScript + Tailwind + Vite + Lucide React

Usa npm run dev para iniciar el servidor y captura:
- Header
- Card colapsada y expandida
- Formulario de entrada
- Estados de filtros
```

---

¿Quieres que también te prepare un script de automation que ejecute todo esto automáticamente?
