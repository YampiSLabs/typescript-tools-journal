# Especificación Técnica: typescript-tools-journal

## Resumen del Proyecto
Una herramienta de bitácora técnica para desarrolladores, enfocada en la documentación rápida y estructurada de aprendizajes sobre tecnologías emergentes (LLMs, agentes, etc.).

## Decisiones de Diseño
- **Estética**: Basada en colores oscuros (`#0a0a0b`, `#111114`) con acentos en morado (`#6c5ce7`) para un look moderno y profesional.
- **Interacción**: Enfoque en "Click-to-expand" para las tarjetas para mantener una lista limpia y legible.
- **UX**: Validación de campos en formularios de entrada y feedback visual inmediato (badges de estado, estrellas de rating).

## API de Componentes
Ver `docs/components.md` para el detalle exhaustivo de la API de componentes.

## Decisiones Técnicas
- **React + TypeScript**: Garantiza seguridad de tipos en la estructura de datos del journal.
- **Sin Backend**: La decisión fundamental fue priorizar la simplicidad y la persistencia basada en Git sobre una base de datos compleja.
- **Tailwind CSS**: Utilizado para mantener una UI consistente y modular sin necesidad de CSS-in-JS pesado.

## Limitaciones Conocidas
- **No persistencia en tiempo real**: Los cambios requieren un commit en el repo para ser visibles globalmente (aunque se reflejan localmente si se edita el JSON).
- **Formulario de edición**: Aunque el formulario existe, los datos deben ser guardados manualmente en `src/data/entries.json` para persistir entre recargas (la UI no guarda el archivo automáticamente).

## Alternativas Consideradas
- **Backend (Supabase/Firebase)**: Descartado por querer mantener el proyecto 100% estático y libre de mantenimiento.
- **LocalStorage**: Descartado para preferir el versionado de Git de los datos, facilitando el tracking de aprendizajes.
