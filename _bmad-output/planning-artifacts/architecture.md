---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
workflowType: 'architecture'
project_name: 'aine'
user_name: 'Robert'
date: '2026-04-07T13:39:18.723Z'
lastStep: 8
status: 'complete'
completedAt: '2026-04-07T13:47:00Z'
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**
- Create todo items with textual description
- Visualize list of todos with immediate updates
- Mark todos as complete with visual distinction
- Delete todo items
- Persist todos across user sessions
- Empty, loading, and error states

**Non-Functional Requirements:**
- Fast and responsive interactions (feel instantaneous)
- Cross-device support (desktop + mobile)
- Data consistency and durability
- Simplicity and maintainability
- Easy to extend without breaking existing code
- Minimal dependencies and over-engineering

**Scale & Complexity:**
- **Project complexity**: Low-to-Medium (focused scope, clean architecture required)
- **Primary domain**: Full-stack web application (frontend + backend + database)
- **Estimated architectural components**: 5-6 (API layer, data layer, frontend components, state management, error handling, persistence)

### Technical Constraints & Dependencies

- **Single-user focus** (no authentication required initially, but architecture must allow future multi-user expansion)
- **Real-time responsiveness required** (synchronous operations, no polling)
- **Extensibility requirement** (auth, multi-user, and advanced features must be addable without architectural refactoring)
- **Simplicity mandate** (avoid over-engineering or unnecessary complexity)

### Cross-Cutting Concerns Identified

- **Error handling**: Both client-side (UI feedback) and server-side (data validation)
- **State synchronization**: Frontend-backend data consistency
- **Data validation**: Input validation and constraint enforcement
- **Responsive design**: Mobile-first consideration
- **Data persistence**: Reliable storage across sessions

## Starter Template Evaluation

### Primary Technology Domain

Full-Stack Web Application — JavaScript/TypeScript with React frontend and Node.js backend API

### Starter Options Considered

1. **Next.js (v16.2.2)** ⭐ RECOMMENDED
   - Full-stack framework (frontend + API routes)
   - TypeScript out of the box
   - App Router with modern patterns
   - Built-in API layer (no separate backend needed initially)
   - Excellent for extensibility
   - Production-ready defaults (Tailwind CSS, ESLint, formatting)

2. **Create React App + Separate Express Backend**
   - More separation of concerns
   - More complex setup
   - Better for larger teams with separate frontend/backend
   - Overkill for Todo app scope

3. **Vite + Express**
   - Lighter than Next.js
   - More manual configuration
   - Good learning tool but less integrated

### Selected Starter: Next.js (v16.2.2)

**Rationale for Selection:**
- ✅ Full-stack in one repository (frontend + API routes together)
- ✅ TypeScript enabled by default
- ✅ Modern routing and file-based API structure
- ✅ Built-in support for environment variables and secrets
- ✅ Tailwind CSS for responsive design (mobile + desktop)
- ✅ Zero-config ESLint and formatting
- ✅ Easy to extend with authentication later
- ✅ Perfect for the "simple but extensible" requirement

**Initialization Command:**

```bash
npx create-next-app@latest aine --typescript --tailwind --eslint --yes
```

**Architectural Decisions Provided by Starter:**

**Language & Runtime:**
- Node.js 18+ (LTS recommended)
- TypeScript with strict mode enabled
- ESM modules and modern JavaScript

**Styling Solution:**
- Tailwind CSS for utility-first styling
- Mobile-first responsive design
- Built-in dark mode support

**Build Tooling:**
- Turbopack (next-gen bundler) for development
- Webpack for production
- Automatic code splitting and optimization
- Hot Module Replacement (HMR) for instant feedback

**Testing Framework:**
- Jest configured (ready for unit tests)
- React Testing Library ready (component tests)
- Playwright ready (E2E tests)

**Code Organization:**
```
app/                    # Frontend and API routes
├── page.tsx            # Todo list view
├── layout.tsx          # Root layout
└── api/                # API routes
    ├── todos/          # TODO: CRUD endpoints
    └── route.ts
public/                 # Static assets
tests/                  # Test files
.env.local              # Local environment variables
```

**Development Experience:**
- Next.js dev server with HMR
- TypeScript strict type checking
- ESLint with Next.js rules
- Prettier code formatting (auto on save)
- Chrome DevTools integration ready

**Database Ready:**
- Environment variables for database connection strings
- Ready for SQLite (local), PostgreSQL (cloud), or any Node.js ORM (Prisma, Drizzle, TypeORM)

**Note:** Project initialization using `create-next-app` should be the first implementation story.

## Core Architectural Decisions

### Data Architecture

**Database Choice: SQLite with Prisma ORM (v7.6.0)**
- Rationale: Zero-setup local development, perfect for single-user MVP, easily migrated to PostgreSQL for future multi-user features
- ORM: Prisma v7.6.0 (TypeScript-first, migrations, type-safe queries)
- Data Validation: Prisma schema validation + Zod for API request validation
- Migration Strategy: Prisma migrations stored in version control, applied via CI/CD
- Caching: Redis (deferred) — not needed for MVP, can be added for performance later

### API & Communication Patterns

**REST API via Next.js API Routes**
- Endpoints: `/api/todos` (GET, POST), `/api/todos/[id]` (GET, PUT, DELETE)
- Error Handling: Consistent JSON error responses with HTTP status codes
- Request Validation: Zod schemas for type-safe request validation
- Response Format: JSON with standardized structure
- CORS: Handled by Next.js same-origin defaults (no explicit middleware needed for single-origin SPA)

### Frontend Architecture

**State Management: React Context + Custom Hooks**
- Rationale: Minimal but sufficient for single-user todo state, no Redux complexity
- Data Flow: Component → Context → API call → Context update → UI re-render
- Loading States: UI indicators for pending operations
- Error Handling: Toast notifications for user feedback

**Component Structure:**
```
app/
├── components/
│   ├── TodoList.tsx       # Main list component
│   ├── TodoItem.tsx       # Individual todo item
│   ├── TodoForm.tsx       # Create/edit form
│   ├── Toast.tsx          # Error/success notifications
│   └── LoadingSpinner.tsx # Loading state
├── api/
│   └── todos/
│       ├── route.ts       # GET (list), POST (create)
│       └── [id]/
│           └── route.ts   # GET, PUT (update), DELETE
└── page.tsx               # Todo app page
```

**Performance:**
- Next.js automatic code splitting
- Tailwind CSS tree-shaking
- Image optimization (if needed)
- Static generation where possible

### Authentication & Security

**Single-User Focus (No Auth Required):**
- Deferred: Authentication (JWT, OAuth) — architecture allows adding later
- API Security: Input validation, SQL injection prevention via Prisma
- HTTPS: Required in production
- Environment Variables: API keys and secrets in .env.local (dev), deployment secrets (prod)
- CORS: Next.js same-origin defaults (add explicit middleware when multi-origin needed)

### Infrastructure & Deployment

**Development:**
- Local SQLite database (`aine.db` file)
- Node.js 18+
- `npm run dev` starts Next.js dev server on localhost:3000

**Production (Recommended: Vercel or Railway):**
- Environment: Node.js runtime
- Database: SQLite (file-based) or PostgreSQL (recommended for prod)
- Deployment: Docker container or serverless
- CI/CD: GitHub Actions (basic: lint, test, build)
- Monitoring: Basic error logging

### Implementation Sequence

1. **Project Setup** → Create Next.js project with starter command
2. **Database Setup** → Install Prisma, create schema, generate client
3. **API Implementation** → Build CRUD endpoints with validation
4. **Frontend Implementation** → Build components and state management
5. **Testing** → Unit tests (Jest), E2E tests (Playwright)
6. **Deployment** → Dockerize and deploy

### Cross-Component Dependencies

- **API changes** → Requires frontend hook updates
- **Data model changes** → Requires Prisma migration + API validation updates
- **State management** → Frontend components depend on Context setup
- **Error handling** → Frontend needs consistent API error format

## Implementation Patterns & Consistency Rules

### Naming Conventions

**Database (Prisma Schema):**
- Tables: lowercase plural (todos, not todo or Todos)
- Columns: camelCase (createdAt, completedAt, not created_at)
- Relations: single camelCase (user, not User or users)
- IDs: `id` for primary key, `{model}Id` for foreign keys (e.g., `userId`)

**API Routes & Endpoints:**
- Plural resource names: `/api/todos` (not `/api/todo`)
- Route parameters: `[id]` format in Next.js file structure
- Query parameters: camelCase (sortBy, filterBy)
- HTTP methods: Standard REST (GET, POST, PUT, DELETE)

**Frontend Code:**
- Components: PascalCase file names and exports (TodoList.tsx, TodoItem.tsx)
- Hooks: camelCase prefixed with "use" (useTodos, useApi)
- Utility functions: camelCase (formatDate, calculateDaysAgo)
- Variables/state: camelCase (todos, isLoading, errorMessage)
- CSS classes: Tailwind utility classes only (no custom CSS classes needed)

### Structure Patterns

**Project Organization:**
```
aine/
├── app/
│   ├── components/          # React components
│   ├── api/                # API route handlers
│   │   └── todos/
│   │       ├── route.ts    # GET, POST
│   │       └── [id]/route.ts
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── prisma/
│   └── schema.prisma       # Database schema
├── tests/                  # Test files (mirror app structure)
├── public/                 # Static assets
└── package.json
```

**Tests Location:**
- Unit/component tests: co-located as `*.test.ts` or `*.test.tsx` next to the code
- Integration tests: `tests/api/*.test.ts`
- E2E tests: `tests/e2e/*.spec.ts` (Playwright)

### API Format Patterns

**Success Response:**
```json
{
  "data": {...},
  "success": true
}
```

**Error Response:**
```json
{
  "error": {
    "message": "Human-readable error message",
    "code": "ERROR_CODE",
    "details": {}
  },
  "success": false
}
```

**Dates:** ISO 8601 format in JSON (`2026-04-07T13:45:00Z`)

**Field Naming:** All API responses use camelCase (createdAt, completedAt, not created_at)

### Data Validation Patterns

**Request Validation:**
- Use Zod schemas for all API requests
- Validate in API route handler before processing
- Return 400 with validation error details on failure

**Response Validation:**
- Prisma provides schema-level validation
- Transform timestamps to ISO strings in API responses

### Error Handling Patterns

**API Level:**
- 400 Bad Request: Invalid input/validation errors
- 404 Not Found: Resource doesn't exist
- 500 Internal Server Error: Server failures
- All errors include `code` and `message` fields

**Frontend Level:**
- Catch API errors and display as toast notifications
- Show loading spinners during async operations
- Display user-friendly error messages (from API error message field)
- Log detailed errors to console (dev only)

### Loading State Patterns

**Frontend:**
- `isLoading` boolean in component state
- Disable buttons/inputs during loading
- Show spinner state
- Never show error and loading together (error takes precedence)

**API:**
- No loading state needed server-side
- Next.js handles concurrent requests

### State Management Patterns

**React Context Usage:**
- Single `TodoContext` with todos state and action functions
- Custom hook `useTodos()` provides easy access to todos and functions
- No complex state logic — keep it simple

**State Updates:**
- Optimistic updates on client (update state before API call)
- Rollback on API failure
- Reflect API response in state after success

### Enforcement Guidelines

**All AI Agents MUST:**
- Follow naming conventions exactly as specified
- Organize files in the project structure defined above
- Use the API response format specified
- Handle errors with the error response format
- Use Zod for request validation
- Co-locate tests with implementation files
- Use TypeScript strict mode
- Add JSDoc comments for public functions and components

## Project Structure & Boundaries

### Complete Project Directory Structure

```
aine/
├── README.md                          # Project documentation
├── package.json                       # Dependencies, scripts, metadata
├── next.config.js                     # Next.js configuration
├── tailwind.config.js                 # Tailwind CSS configuration
├── tsconfig.json                      # TypeScript configuration
├── .env.example                       # Example environment variables
├── .env.local                         # Local environment (git-ignored)
├── .gitignore                         # Git exclusions
├── .eslintrc.json                     # ESLint configuration
├── .github/
│   └── workflows/
│       └── ci.yml                     # CI/CD pipeline (lint, test, build)
│
├── app/                               # Next.js App Router
│   ├── layout.tsx                     # Root layout wrapper
│   ├── page.tsx                       # Home page (todo list view)
│   ├── globals.css                    # Global styles (Tailwind imports)
│   ├── api/
│   │   └── todos/
│   │       ├── route.ts               # GET (list), POST (create)
│   │       └── [id]/
│   │           └── route.ts           # GET (fetch), PUT (update), DELETE
│   └── components/
│       ├── TodoList.tsx               # Main todo list component
│       ├── TodoItem.tsx               # Individual todo item component
│       ├── TodoForm.tsx               # Create/edit form component
│       ├── Toast.tsx                  # Error/success notification
│       ├── LoadingSpinner.tsx         # Loading state component
│       └── ErrorBoundary.tsx          # Error boundary wrapper
│
├── lib/                               # Shared utilities and helpers
│   ├── api.ts                         # API client utilities
│   ├── db.ts                          # Database client setup
│   ├── validation.ts                  # Zod schemas for validation
│   ├── types.ts                       # Shared TypeScript types
│   └── utils.ts                       # General utilities (formatDate, etc.)
│
├── hooks/                             # Custom React hooks
│   ├── useTodos.ts                    # Todos CRUD operations hook
│   ├── useApi.ts                      # Generic API call hook
│   └── useLocalStorage.ts             # Local storage management hook
│
├── prisma/
│   ├── schema.prisma                  # Database schema definition
│   └── migrations/                    # Database migration files
│       └── (auto-generated)
│
├── tests/
│   ├── setup.ts                       # Test configuration
│   ├── api/
│   │   ├── todos.test.ts              # API route tests
│   │   └── fixtures.ts                # Test data and mocks
│   ├── components/
│   │   ├── TodoList.test.tsx          # Component tests
│   │   ├── TodoItem.test.tsx
│   │   └── mocks.ts                   # Component test mocks
│   └── e2e/
│       ├── todo-crud.spec.ts          # End-to-end tests (Playwright)
│       └── fixtures.ts                # E2E test fixtures
│
├── public/                            # Static assets
│   ├── favicon.ico
│   └── images/
│
└── docker-compose.yml                 # Docker Compose for local dev (optional)
```

### Architectural Boundaries

**API Boundaries:**
- `/api/todos` — Collection endpoint (GET all, POST create)
- `/api/todos/[id]` — Item endpoint (GET one, PUT update, DELETE)
- All endpoints return standardized JSON response format
- All errors return standardized error format

**Component Boundaries:**
- **Layout Components**: Layout.tsx (root wrapper)
- **Feature Components**: TodoList.tsx (container), TodoItem.tsx (item), TodoForm.tsx (input)
- **UI Components**: Toast.tsx (notifications), LoadingSpinner.tsx (loading), ErrorBoundary.tsx (errors)
- Components use React Context via useTodos hook for state
- No prop drilling beyond 2 levels

**Service Boundaries:**
- **useTodos Hook**: Manages todo CRUD operations, API communication, state updates
- **useApi Hook**: Generic API call wrapper with error handling
- **Prisma Client**: All database queries, initialized in lib/db.ts
- **Validation**: Zod schemas in lib/validation.ts shared between frontend and API

**Data Boundaries:**
- Frontend state: React Context (TodoContext)
- Database: SQLite via Prisma
- API response: Standardized JSON format with data/error structure
- Local storage: Optional caching (deferred)

### Requirements to Structure Mapping

**Core Features:**
- **Create Todo**: `POST /api/todos` → route.ts, TodoForm.tsx, useTodos hook
- **Read Todos**: `GET /api/todos` → route.ts, TodoList.tsx, useTodos hook
- **Update Todo (Complete)**: `PUT /api/todos/[id]` → [id]/route.ts, TodoItem.tsx, useTodos hook
- **Delete Todo**: `DELETE /api/todos/[id]` → [id]/route.ts, TodoItem.tsx, useTodos hook
- **Responsive UI**: All components use Tailwind CSS for mobile + desktop
- **Error Handling**: Toast.tsx, API error responses, try-catch in hooks

**Cross-Cutting Concerns:**
- **Data Validation**: lib/validation.ts (Zod schemas), API request validation in route.ts
- **Error Handling**: ErrorBoundary.tsx (UI), useApi hook (API errors), Toast.tsx (user feedback)
- **Loading States**: LoadingSpinner.tsx, isLoading state in useTodos, disabled buttons in TodoForm
- **Type Safety**: lib/types.ts (shared types), generated Prisma types

### Integration Points

**Internal Communication:**
1. User action (click button) → TodoItem/TodoForm component
2. Component calls useTodos function (e.g., updateTodo, deleteTodo)
3. useTodos calls useApi with API endpoint
4. useApi makes HTTP request to `/api/todos/[id]`
5. API route queries Prisma, returns JSON response
6. useTodos updates React Context state
7. Context update triggers TodoList re-render
8. UI reflects changes (success) or shows Toast (error)

**External Integrations:**
- Database: SQLite (local file) or PostgreSQL (future production)
- API documentation: OpenAPI/Swagger (deferred)

**Data Flow:**
```
User Action → Component → Hook (useTodos) → API Route → Prisma → Database
                                                ↓
                          JSON Response ← Error/Success ← Database
                                ↓
                        Context Update → Re-render → UI
```

### File Organization Patterns

**Configuration Files:**
- Root level: package.json, tsconfig.json, next.config.js, tailwind.config.js
- Environment: .env.example (committed), .env.local (git-ignored)
- CI/CD: .github/workflows/ci.yml

**Source Code Organization:**
- App logic: app/page.tsx, app/layout.tsx (Next.js App Router)
- API routes: app/api/todos/route.ts and [id]/route.ts
- Components: app/components/ (organized by responsibility)
- Hooks: hooks/ (custom React hooks)
- Utilities: lib/ (database, API, validation, types, utils)
- Prisma: prisma/schema.prisma

**Test Organization:**
- API tests: tests/api/ (mirror app/api structure)
- Component tests: tests/components/ (mirror app/components)
- E2E tests: tests/e2e/ (Playwright specs)
- Test fixtures: **/fixtures.ts in each directory

**Asset Organization:**
- Static: public/ (favicon, images)
- Styles: Tailwind utilities only (no custom CSS files)

### Development Workflow Integration

**Development Server:**
- `npm run dev` → Next.js dev server on localhost:3000
- Auto-reload on code changes
- SQLite database at `./prisma/aine.db` (local)

**Build Process:**
- `npm run build` → Next.js production build
- `npm start` → Production server

**Deployment:**
- Docker container with Node.js runtime
- Environment variables: DATABASE_URL, NODE_ENV
- Startup: `npm run build && npm start`

## Architecture Validation Results

### Coherence Validation ✅

**Decision Compatibility:**
- ✅ Next.js (v16.2.2) + React + TypeScript + Tailwind CSS all work together seamlessly
- ✅ Prisma (v7.6.0) + SQLite + TypeScript are fully compatible
- ✅ API routes in Next.js integrate with Prisma client without conflicts
- ✅ React Context + Hooks model works cleanly with Next.js
- ✅ All versions are compatible and widely used together

**Pattern Consistency:**
- ✅ Naming conventions (camelCase, plural resources) align with REST/TypeScript standards
- ✅ Component structure patterns support React best practices
- ✅ State management pattern (Context + Hooks) matches project scope
- ✅ Error handling patterns work across API and frontend layers
- ✅ All patterns reduce implementation conflicts

**Structure Alignment:**
- ✅ Project structure follows Next.js App Router conventions
- ✅ API routes organization supports RESTful patterns defined
- ✅ Component organization enables both feature and UI separation
- ✅ Test locations support all testing types (unit, integration, E2E)
- ✅ Structure enables the defined communication patterns

### Requirements Coverage Validation ✅

**Functional Requirements Coverage:**
- ✅ Create todo items: POST /api/todos, TodoForm component, useTodos hook
- ✅ Read/List todos: GET /api/todos, TodoList component, useTodos hook
- ✅ Update/Complete todos: PUT /api/todos/[id], TodoItem component, useTodos hook
- ✅ Delete todos: DELETE /api/todos/[id], TodoItem component, useTodos hook
- ✅ Display metadata: Schema includes createdAt, updated architecture covers timestamps
- ✅ Responsive design: Tailwind CSS configured for mobile + desktop

**Non-Functional Requirements Coverage:**
- ✅ Fast, responsive interactions: Next.js HMR + React Context provide instant updates
- ✅ Immediate visual feedback: Loading spinner and toast notifications defined
- ✅ Cross-device support: Tailwind CSS mobile-first responsive design included
- ✅ Data persistence: Prisma + SQLite database persists across sessions
- ✅ Simplicity: No unnecessary libraries, minimal dependencies
- ✅ Extensibility: Architecture allows adding auth/multi-user later without refactor
- ✅ Basic error handling: Consistent error responses, user-facing error messages, logging

### Implementation Readiness Validation ✅

**Decision Completeness:**
- ✅ Technology stack fully specified with versions (Next.js 16.2.2, Prisma 7.6.0, etc.)
- ✅ Database choice documented (SQLite MVP, PostgreSQL for production)
- ✅ API design patterns fully specified (REST endpoints, response formats)
- ✅ Frontend architecture defined (React Context, custom hooks)
- ✅ All critical decisions documented with rationale

**Structure Completeness:**
- ✅ Complete directory tree with all files specified
- ✅ Component boundaries clearly defined
- ✅ API boundaries established (/api/todos, /api/todos/[id])
- ✅ Integration points documented (frontend → API → database)
- ✅ Test structure organized with fixtures and mocks

**Pattern Completeness:**
- ✅ Naming conventions comprehensive (database, API, components, functions)
- ✅ Structure patterns fully defined (project organization, tests, assets)
- ✅ API format patterns specified (response wrapper, error format, data types)
- ✅ Error handling patterns documented for all layers
- ✅ Loading state patterns defined (UI indicators, button disabling)
- ✅ State management pattern documented clearly

### Gap Analysis Results

**Critical Gaps:** None identified
- All required architectural decisions made
- All implementation patterns defined
- Project structure complete and specific

**Important Gaps:** None identified
- Architecture is comprehensive for the scope
- Patterns are clear and consistent
- Structure supports all defined operations

**Nice-to-Have Enhancements (Post-MVP):**
- Caching strategy (Redis) documented as deferred
- Authentication system (JWT/OAuth) deferred with extensibility path shown
- Database migration to PostgreSQL path documented
- Monitoring and logging (optional, can be added later)

### Architecture Completeness Checklist

**✅ Requirements Analysis**
- [x] Project context thoroughly analyzed from PRD
- [x] Scale and complexity assessed (low-to-medium, focused scope)
- [x] Technical constraints identified (single-user MVP, extensible architecture)
- [x] Cross-cutting concerns mapped (validation, error handling, state sync)

**✅ Architectural Decisions**
- [x] Critical decisions documented with versions (Next.js 16.2.2, Prisma 7.6.0, SQLite)
- [x] Technology stack fully specified and verified
- [x] Integration patterns defined (API ↔ Database, Frontend ↔ API)
- [x] Performance considerations addressed (code splitting, tree-shaking, HMR)

**✅ Implementation Patterns**
- [x] Naming conventions established (camelCase, plural resources, etc.)
- [x] Structure patterns defined (project organization, file locations)
- [x] Communication patterns specified (Context, API, error responses)
- [x] Process patterns documented (error handling, loading states, validation)

**✅ Project Structure**
- [x] Complete directory structure defined with all files
- [x] Component boundaries established and documented
- [x] Integration points mapped (user action → component → API → DB)
- [x] Requirements to structure mapping complete

### Architecture Readiness Assessment

**Overall Status:** ✅ **READY FOR IMPLEMENTATION**

**Confidence Level:** High — All decisions are coherent, patterns are comprehensive, structure is complete

**Key Strengths:**
- Clean, minimal technology stack (Next.js + Prisma + React Context)
- Comprehensive naming conventions preventing AI agent conflicts
- Clear separation of concerns (API routes, components, hooks, utilities)
- Well-defined error handling and loading state patterns
- Extensible architecture allowing future features without refactoring
- Excellent TypeScript support for type safety across all layers

**Areas for Future Enhancement:**
- Add caching layer (Redis) when performance requires it
- Implement authentication (JWT) when multi-user support needed
- Migrate database to PostgreSQL for production scaling
- Add monitoring and structured logging
- Implement API documentation (OpenAPI/Swagger)

### Implementation Handoff

**Ready for Next Phase:**
This architecture is complete and ready to guide AI agents through consistent implementation. All critical decisions are made, patterns are documented, and project structure is defined.

**AI Agent Guidelines:**
- Follow all architectural decisions exactly as documented
- Use implementation patterns consistently across all components
- Respect project structure and file organization boundaries
- Refer to this architecture document for all implementation questions
- Report any pattern conflicts immediately for resolution

**First Implementation Step:**
Initialize Next.js project:
```bash
npx create-next-app@latest aine --typescript --tailwind --eslint --yes
```

Then follow the implementation sequence:
1. Project Setup (Next.js initialization)
2. Database Setup (Prisma schema, migrations)
3. API Implementation (CRUD endpoints)
4. Frontend Implementation (Components, state)
5. Testing (Unit, integration, E2E)
6. Deployment (Docker, Docker Compose)
