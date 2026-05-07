# Journal Tecnico

Una aplicacion estatica para llevar un journal tecnico sobre modelos LLM, agentes, herramientas, prompts, workflows, errores y aprendizajes.

## Demo

[Ver en vivo](https://tu-usuario.github.io/typescript-tools-journal/)

## Caracteristicas

- **Busqueda textual** en titulos, resumenes y etiquetas
- **Filtros** por categoria, tags, rating y status
- **Diseno oscuro** moderno y responsive
- **Sin backend**: los datos viven en un JSON versionado en Git
- **100% estatica**: deploy en GitHub Pages

## Stack

- **React 18** + **TypeScript 5**
- **Vite 5** (bundler y dev server)
- **Tailwind CSS 3** (utility-first)
- **Vitest** + **@testing-library/react** (testing)

## Estructura

```
src/
├── components/      # Componentes React
│   ├── Card.tsx
│   ├── SearchBar.tsx
│   ├── FilterBar.tsx
│   ├── TagBadge.tsx
│   ├── StatusBadge.tsx
│   ├── RatingStars.tsx
│   ├── EmptyState.tsx
│   └── ErrorBoundary.tsx
├── lib/
│   └── entries.ts   # Logica de datos
├── types/
│   └── journal.ts   # Tipos TypeScript
├── data/
│   └── entries.json # Datos del journal
├── App.tsx
└── main.tsx
```

## Comandos

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Ejecutar tests
npm test

# Construir para produccion
npm run build

# Vista previa de produccion
npm run preview
```

## Como anadir entradas

1. Edita `src/data/entries.json`
2. Anade una nueva entrada con este formato:

```json
{
  "id": "2026-05-08-mi-experiencia",
  "date": "2026-05-08",
  "title": "Titulo descriptivo",
  "summary": "Resumen de 1-2 frases",
  "body": "Contenido en Markdown...",
  "category": "tools",
  "tools": ["Vite", "React"],
  "models": ["GPT-4o"],
  "tags": ["tag1", "tag2"],
  "rating": 5,
  "status": "published",
  "lessons": ["Aprendizaje 1", "Aprendizaje 2"],
  "links": [
    { "url": "https://ejemplo.com", "label": "Documentacion" }
  ]
}
```

3. Valida el JSON: `npx tsc --noEmit`
4. Commit y push: `git add src/data/entries.json && git commit -m "feat: nueva entrada"`
5. GitHub Actions deployara automaticamente

## Arquitectura

### Flujo de datos

1. Los datos se cargan desde `entries.json` via import estatico
2. `entries.ts` proporciona funciones puras para filtrar y buscar
3. Los componentes reciben los datos y manejan la UI
4. No hay estado persistente ni backend

### Categorias

- `models` - Modelos LLM (GPT-4, Claude, etc.)
- `agents` - Agentes y sistemas autonomos
- `tools` - Herramientas y frameworks
- `prompts` - Prompts y tecnicas
- `workflows` - Flujos de trabajo y procesos
- `errors` - Errores encontrados y soluciones
- `discards` - Ideas descartadas
- `learnings` - Aprendizajes generales

## Que NO incluye

- Backend o base de datos
- Autenticacion
- Edicion desde la UI
- localStorage
- Cookies

## Licencia

MIT
