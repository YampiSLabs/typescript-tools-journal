# AGENTS.md — typescript-tools-journal

## Stack permitido
- React 18 + TypeScript 5 (strict mode)
- Vite 5 (bundler, dev server, build)
- Tailwind CSS 3 (PostCSS plugin, utility-first)
- Vitest + @testing-library/react (TDD)
- react-markdown + remark-gfm (solo para renderizado de body)
- GitHub Actions + GitHub Pages (deploy)

## Stack PROHIBIDO
- NINGÚN router (react-router, tanstack-router, etc.)
- NINGUNA librería de estado (Redux, Zustand, Jotai, MobX, etc.)
- NINGUNA librería de formularios (React Hook Form, Formik, etc.)
- NINGUNA librería de fechas (date-fns, dayjs, moment, luxon, etc.)
- NINGUNA librería de iconos (heroicons, lucide, phosphor, etc.)
- NINGUNA librería de componentes (MUI, Chakra, Radix, shadcn, etc.)
- NINGUNA librería de animaciones (framer-motion, react-spring, etc.)
- NINGÚN CSS-in-JS (styled-components, emotion, etc.)
- NINGÚN backend, BaaS, o API externa

## Cómo trabajar con el JSON de datos
- Los datos viven en `src/data/entries.json`
- Se importan estáticamente: `import entries from '../data/entries.json'`
- NUNCA usar fetch, axios, o import dinámico para cargar entries
- NUNCA modificar entries.json desde el código de la app
- NUNCA usar localStorage como fuente de verdad
- Las ediciones al JSON se hacen a mano, se validan con `npx tsc --noEmit`, y se commitean

## Cómo validar cambios
- `npx tsc --noEmit` — 0 errores (obligatorio antes de commit)
- `npx vitest run` — todos los tests pasan (obligatorio antes de commit)
- `npm run build` — build exitoso (obligatorio antes de push)
- `npm run dev` — verificar visualmente en navegador

## Reglas de edición
- UN componente por archivo. Sin barrel files.
- Props interface en el mismo archivo del componente.
- Tests en `*.test.ts(x)` junto al componente.
- Tailwind classes directamente en JSX. Sin `@apply` en CSS.
- Strings en español, hardcodeados (sin i18n).
- Tipos estrictos: sin `any`, sin `@ts-ignore`, sin `as` casts innecesarios.
- Sin console.log en producción. Solo en desarrollo y tests.

## Criterios de calidad
- Bundle < 200KB gzipped (verificar con `npm run build`)
- Sin dependencias añadidas sin justificación escrita en el PR
- Tests unitarios para toda función exportada en `src/lib/`
- Tests de componente para todo componente en `src/components/`
- Cobertura ≥ 80%

## Qué NO debe hacer el agente
- NO añadir dependencias sin preguntar
- NO crear nuevos archivos de configuración sin justificar
- NO modificar tsconfig.json, vite.config.ts, tailwind.config.js sin aprobación
- NO cambiar el schema de entries.json sin actualizar tipos y tests
- NO hacer refactors grandes (>3 archivos) sin plan previo
- NO mergear a main sin que pasen tests + build
- NO deployar manualmente (solo vía GitHub Actions)
