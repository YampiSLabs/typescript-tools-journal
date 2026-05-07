# Journal Técnico

Una aplicación estática para llevar un journal técnico sobre modelos LLM, agentes, herramientas, prompts, workflows, errores y aprendizajes.

## Vista Previa

| Header | Card Colapsada |
| :--- | :--- |
| ![Header](docs/screenshots/header.png) | ![Card Colapsada](docs/screenshots/card-collapsed.png) |

| Card Expandida | Formulario |
| :--- | :--- |
| ![Card Expandida](docs/screenshots/card-expanded.png) | ![Formulario](docs/screenshots/entry-form.png) |

## Características

- **Búsqueda textual**: Filtra en tiempo real por títulos, resúmenes y etiquetas.
- **Filtrado avanzado**: Categorías, tags, rating y status.
- **Diseño oscuro**: UI moderna, responsive y estilizada con Tailwind CSS.
- **Arquitectura estática**: Sin backend, los datos se versionan en JSON dentro del repo.
- **Markdown compatible**: Visualización de cuerpo de notas en formato Markdown.

## Stack Técnico

- **React 18** + **TypeScript 5**
- **Vite 5** (bundler y dev server)
- **Tailwind CSS 3** (estilos)
- **Lucide React** (iconos)
- **Vitest** + **@testing-library/react** (testing)

## Arquitectura

El flujo de datos es unidireccional y estático:

1.  **Carga**: Los datos se importan desde `src/data/entries.json`.
2.  **Lógica**: `src/lib/entries.ts` contiene funciones puras para el filtrado, búsqueda y transformación de datos.
3.  **UI**: Los componentes React consumen las props y exponen eventos para la interacción.
4.  **Estado**: El estado de filtrado y expansión se gestiona localmente en los componentes (`useState`).

## Instrucciones de Uso

### Desarrollo

```bash
npm install       # Instalar dependencias
npm run dev       # Iniciar servidor de desarrollo
npm test          # Ejecutar tests
```

### Añadir Entradas

Edita `src/data/entries.json` añadiendo una nueva entrada. El formato está validado mediante los tipos en `src/types/journal.ts`.

## Contribución

¡Las contribuciones son bienvenidas! Simplemente abre un PR con tu nueva entrada o mejora en el código.

## Licencia

MIT
