/** Categorías cerradas del journal — NO añadir sin actualizar este tipo */
export type Category =
  | 'models'
  | 'agents'
  | 'tools'
  | 'prompts'
  | 'workflows'
  | 'errors'
  | 'discards'
  | 'learnings';

/** Estados del ciclo de vida de una entrada */
export type Status =
  | 'draft'
  | 'published'
  | 'archived';

/** Enlace externo con etiqueta */
export interface Link {
  url: string;     // obligatorio
  label: string;   // obligatorio (si está vacío, se muestra la URL)
}

/** Entrada completa del journal */
export interface Entry {
  id: string;            // obligatorio — formato: "YYYY-MM-DD-slug-descriptivo"
  date: string;           // obligatorio — ISO 8601 date-only: "2024-01-15"
  title: string;          // obligatorio — título descriptivo en español
  summary: string;        // obligatorio — resumen de 1-2 frases
  body: string;           // obligatorio — contenido en Markdown
  category: Category;     // obligatorio — debe ser uno del enum
  tools: string[];        // opcional — herramientas usadas (ej: ["Vite", "Vitest"])
  models: string[];       // opcional — modelos LLM usados (ej: ["GPT-4o", "Claude 3.5"])
  tags: string[];         // obligatorio — al menos 1 tag para filtrado
  rating: number;         // obligatorio — entero 1-5
  status: Status;         // obligatorio — draft | published | archived
  lessons: string[];      // opcional — aprendizajes clave
  links: Link[];          // opcional — enlaces relacionados
}
