# Compos v2

Refactor de [Compos](../Compos/Compos) a una arquitectura moderna: React + TypeScript + GraphQL + MongoDB.

## Stack

- **Monorepo**: npm workspaces
- **Frontend** (`apps/web`): Vite 5 + React 18 + TypeScript + Ant Design 5 + Apollo Client + graphql-codegen
- **Backend** (`apps/api`): Apollo Server 4 + Express + TypeScript + Mongoose + JWT + bcrypt
- **Base de datos**: MongoDB

## Estructura

```
Compos-v2/
├── apps/
│   ├── web/         # SPA
│   └── api/         # GraphQL API
├── package.json     # workspaces root
└── tsconfig.base.json
```

## Requisitos

- Node 20+
- MongoDB local (o `mongodb://localhost:27017`)

## Setup

```bash
npm install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
npm run migrate:json   # importa db.json del proyecto antiguo a MongoDB
npm run dev            # arranca web + api en paralelo
```

| URL                              | Servicio          |
| -------------------------------- | ----------------- |
| http://localhost:5173            | Frontend (Vite)   |
| http://localhost:4000/graphql    | API GraphQL       |

## Scripts

| Comando              | Descripción                              |
| -------------------- | ---------------------------------------- |
| `npm run dev`        | Levanta web + api en paralelo            |
| `npm run build`      | Build de producción de ambos workspaces  |
| `npm run typecheck`  | Type-check sin emitir                    |
| `npm run codegen`    | Regenera tipos GraphQL desde el schema   |
| `npm run migrate:json` | Importa `db.json` (legacy) a MongoDB    |

## Plan de refactor

Ver `REFACTOR.md` para el plan por fases.
