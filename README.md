# aine - Todo Application

A full-stack todo application built with Next.js, React, TypeScript, and Tailwind CSS. Developed using the BMAD (Business Model Agent-Driven) framework for spec-driven development.

## Tech Stack

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS 4
- **Backend:** Next.js API Routes, Zod validation
- **Database:** SQLite via Prisma 7.6 ORM
- **Testing:** Jest 30 + React Testing Library, Playwright (E2E)
- **Containerization:** Docker with multi-stage builds

## Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose (for containerized deployment)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

The key variable is `DATABASE_URL`. For local development with SQLite:

```
DATABASE_URL=file:./dev.db
```

### 3. Initialize the database

```bash
npx prisma generate
npx prisma migrate dev
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run unit/component tests |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run test:e2e` | Run Playwright E2E tests |

## Project Architecture

```
aine/
├── app/                    # Next.js App Router
│   ├── api/todos/          # REST API (GET, POST, PUT, DELETE)
│   ├── components/         # React components (TodoList, TodoItem, TodoForm, Toast, etc.)
│   ├── page.tsx            # Home page
│   ├── layout.tsx          # Root layout
│   └── error.tsx           # Error boundary
├── lib/                    # Shared utilities
│   ├── db.ts               # Prisma singleton client
│   ├── types.ts            # Shared TypeScript types
│   ├── validation.ts       # Zod schemas
│   ├── api.ts              # Client-side API helper
│   └── utils.ts            # Utility functions
├── hooks/                  # Custom React hooks
│   └── useTodos.ts         # TodoContext + useTodos hook
├── prisma/                 # Database schema and migrations
├── tests/                  # API and E2E tests
└── _bmad-output/           # BMAD planning artifacts
```

### State Management

The app uses React Context (`TodoContext`) with a custom `useTodos` hook for shared state. All CRUD operations are in the context with optimistic updates and rollback on failure.

### API Design

All endpoints follow a standardized response format:

```json
// Success
{ "data": { ... }, "success": true }

// Error
{ "error": { "message": "...", "code": "ERROR_CODE" }, "success": false }
```

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | List all todos (supports `sortBy`, `order` params) |
| POST | `/api/todos` | Create a new todo |
| GET | `/api/todos/[id]` | Get a single todo |
| PUT | `/api/todos/[id]` | Update a todo |
| DELETE | `/api/todos/[id]` | Delete a todo |
| GET | `/api/health` | Health check (verifies DB connectivity) |

## Testing

### Unit & Component Tests

```bash
npm test                 # Run all tests
npm run test:coverage    # With coverage report
```

Component tests are co-located with components (`app/components/*.test.tsx`). API validation tests are in `tests/api/`.

### End-to-End Tests

```bash
npm run test:e2e         # Headless
npm run test:e2e:headed  # With browser visible
```

E2E tests cover: loading the app, adding todos, toggling completion, editing titles, deleting todos, empty state, and validation errors.

## Docker Deployment

### Quick Start

```bash
docker-compose up -d
curl http://localhost:3000/api/health
```

### Commands

```bash
docker-compose logs -f app    # View logs
docker-compose down           # Stop
docker-compose build --no-cache  # Rebuild
```

### Database Persistence

SQLite data is persisted in `./data/` via Docker volume. Delete `./data/` to reset.

### Environment

Docker reads from `.env.docker`. The Dockerfile uses a 3-stage build (builder, deps, runtime) with production-only dependencies and a non-root user for security.

## BMAD Framework

This project was developed using the BMAD spec-driven methodology. Planning artifacts are in `_bmad-output/`:

- **architecture.md** — Technology decisions, API patterns, project structure
- **epics.md** — 4 epics, 19 stories with acceptance criteria
- **implementation-readiness-report** — Pre-implementation validation

See `_bmad/` for the BMAD agent skills and workflow definitions.
