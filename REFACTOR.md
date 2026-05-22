# Plan de refactor Compos → Compos v2

## Fases

### Fase 0 — Scaffolding ✅
- Monorepo npm workspaces
- `apps/web` con Vite + React + TS + ANTD + Apollo Client
- `apps/api` con Apollo Server + Express + TS + Mongoose
- Estructura de carpetas según clinerules

### Fase 1 — Backend (schema + auth)
- Modelos Mongoose: `Profile`, `Compo`
- TypeDefs GraphQL + resolvers
- Auth con JWT + bcrypt (resuelve passwords en plano)
- Script de migración `db.json → MongoDB`

### Fase 2 — Frontend auth (vertical slice)
Validar end-to-end el patrón con la feature más simple antes de tocar lo complejo.
- `LoginCard`, `RegisterCard`, `ProfileCard`
- Apollo Client + JWT en headers
- Codegen de tipos

### Fase 3 — Listados
- `ComposTable`, `MyCompos`, `Explore`
- Queries puras, sin lógica compleja

### Fase 4 — Editor (lo difícil)
- `ElementList` (553 LOC → partir en hook + sub-componentes para cumplir el límite de 400)
- `Blackboard` + drag-drop (migrar de `react-beautiful-dnd` a `@hello-pangea/dnd`)
- `SheetMusic` (VexFlow)
- `Create`, `EditMode`, `ViewMode`

### Fase 5 — Limpieza
- `AnimatedRoutes`, headers, layouts
- Theme ANTD centralizado, estilos globales
- Eliminar dependencias muertas del proyecto viejo (`@reduxjs/toolkit`, `bootstrap`, `mdb-ui-kit`, `@blueprintjs/popover2`, etc.)

## Decisiones de migración del modelo

| Antes (json-server) | Después (MongoDB + GraphQL) | Por qué |
| --- | --- | --- |
| `id: "wdf_2RD03yI"` | `_id: ObjectId` | Estándar Mongoose |
| `password: "12345678"` | `passwordHash: bcrypt` | Seguridad |
| Login via `GET /profiles?password=X` | `mutation login` → JWT | Seguridad + estándar |
| `date: "17/7/2023"` | `date: ISO 8601 DateTime` | Parseable, ordenable |
| `author: "username"` (string) | `author: ObjectId → Profile` | Referencias relacionales |
| `blackList[].length: "13rem"` | `length: Float` (en `rem`) | Separar dato de unidad CSS |
