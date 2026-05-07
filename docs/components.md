# Documentación de Componentes

Este documento detalla los componentes React utilizados en el proyecto `typescript-tools-journal`.

## Card
**Archivo:** `src/components/Card.tsx`
**Props:**
- `entry`: `Entry` (Datos de la entrada)
- `onTagClick?`: `(tag: string) => void`
- `onEdit?`: `(entry: Entry) => void`
- `onDelete?`: `(id: string) => void`

**Descripción:**
Componente de tarjeta expandible que muestra el resumen de una entrada. Permite expandir para ver el contenido completo (markdown), herramientas, modelos, lecciones y enlaces. Incluye funciones de edición y eliminación.

### Estados
- **Default:** Colapsado, muestra título, fecha, rating, status y tags.
- **Hover:** El borde se resalta.
- **Expanded:** Muestra detalles completos (markdown, herramientas, etc.) y cambia el borde a color de acento.
- **Delete Confirmation:** Overlay que pide confirmación antes de eliminar.

### Uso
```tsx
<Card 
  entry={entry} 
  onTagClick={(tag) => ...} 
  onEdit={(entry) => ...} 
  onDelete={(id) => ...} 
/>
```

### Interacciones
- Click en la tarjeta: Expande/Colapsa.
- Click en Tag: Llama a `onTagClick`.
- Click en Editar: Llama a `onEdit`.
- Click en Eliminar: Muestra confirmación.

---

## EmptyState
**Archivo:** `src/components/EmptyState.tsx`
**Props:**
- `hasFilters?`: `boolean` (Default: `false`)
- `onCreate?`: `() => void`

**Descripción:**
Muestra un mensaje de estado vacío cuando no hay entradas para mostrar. Ajusta el mensaje dependiendo de si hay filtros activos o si la lista está vacía.

### Estados
- **Default:** Mensaje base sin botones si no se pasa `onCreate`.

### Uso
```tsx
<EmptyState hasFilters={hasFilters} onCreate={handleCreate} />
```

---

## EntryForm
**Archivo:** `src/components/EntryForm.tsx`
**Props:**
- `entry?`: `Entry` (Si existe, está en modo edición)
- `onSave`: `(entry: Entry) => void`
- `onCancel`: `() => void`

**Descripción:**
Formulario modal para crear o editar entradas. Incluye validación básica de campos obligatorios.

### Estados
- **Default:** Modal centrado sobre el fondo oscuro.

### Uso
```tsx
<EntryForm onSave={handleSave} onCancel={handleCancel} />
```

### Interacciones
- Submit: Llama a `onSave` tras validar.
- Cancel: Llama a `onCancel`.

---

## ErrorBoundary
**Archivo:** `src/components/ErrorBoundary.tsx`
**Props:**
- `children`: `ReactNode`

**Descripción:**
Componente de clase para capturar errores de renderizado en sus hijos y mostrar una interfaz de error amigable.

---

## FilterBar
**Archivo:** `src/components/FilterBar.tsx`
**Props:**
- `categories`: `Category[]`
- `tags`: `string[]`
- `selectedCategory?`: `Category`
- `selectedTags`: `string[]`
- `selectedRating?`: `number`
- `selectedStatus?`: `Status`
- `onCategoryChange`: `(category?: Category) => void`
- `onTagToggle`: `(tag: string) => void`
- `onRatingChange`: `(rating?: number) => void`
- `onStatusChange`: `(status?: Status) => void`
- `onClearFilters`: `() => void`

**Descripción:**
Barra lateral o superior con controles para filtrar las entradas por categoría, rating, status y tags.

---

## RatingStars
**Archivo:** `src/components/RatingStars.tsx`
**Props:**
- `rating`: `number`
- `maxRating?`: `number` (Default: `5`)

**Descripción:**
Componente visual para mostrar el rating de una entrada con estrellas.

---

## SearchBar
**Archivo:** `src/components/SearchBar.tsx`
**Props:**
- `value`: `string`
- `onChange`: `(value: string) => void`
- `placeholder?`: `string`

**Descripción:**
Barra de búsqueda controlada con botón para limpiar el texto.

---

## StatusBadge
**Archivo:** `src/components/StatusBadge.tsx`
**Props:**
- `status`: `Status`

**Descripción:**
Badge que muestra el status de la entrada (Borrador, Publicado, Archivado) con un punto de color indicador.

---

## TagBadge
**Archivo:** `src/components/TagBadge.tsx`
**Props:**
- `tag`: `string`
- `onClick?`: `() => void`
- `isActive?`: `boolean`

**Descripción:**
Badge simple para etiquetas con estilos para estado activo e inactivo.
