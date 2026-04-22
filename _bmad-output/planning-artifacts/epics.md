---
stepsCompleted: [1, 2, 3, 4]
inputDocuments:
  - aine Todo Application (PRD)
  - aine - Architecture Decision Document
project_name: 'aine'
user_name: 'Robert'
date: '2026-04-07T13:48:04.531Z'
lastStep: 4
status: 'complete'
completedAt: '2026-04-07T13:58:12.839Z'
---

# aine - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for aine, decomposing the requirements from the PRD and Architecture into implementable stories with acceptance criteria.

## Requirements Inventory

### Functional Requirements (from PRD)

**Task Creation (FR1-FR10):** Create tasks with text input, Zod validation (1-255 chars), inline error display, optimistic UI addition, UUID + timestamps assigned, auto-clear and refocus after creation, loading state on submit button, sequential entry without reload, error display on API failure

**Task Viewing (FR11-FR17):** Complete task list on home screen, vertical list with visual separation, each item shows checkbox + title + timestamp + edit + delete, sorted by createdAt descending, API supports configurable sorting, empty state with icon/heading/description, loading spinner during initial fetch

**Task Completion (FR18-FR23):** Toggle via checkbox, strikethrough + muted color for completed, standard styling for active, optimistic UI update, rollback on failure, completed tasks remain in same list

**Task Editing (FR24-FR31):** Edit via "Edit" button or title click, inline edit mode with pre-populated input, save via "Save" button or Enter, cancel via "Cancel" button or Escape, cancel restores original, no API call if unchanged, trimmed whitespace, checkbox disabled in edit mode

**Task Deletion (FR32-FR35):** Delete via "Delete" button, optimistic removal, rollback + error toast on failure, graceful 404 handling

**Data Persistence (FR36-FR41):** SQLite via Prisma ORM, survives browser close/refresh, all CRUD operations persisted, state sync on page load, @@index on createdAt

**API Contract (FR42-FR48):** `{data, success: true}` envelope, `{error: {message, code, details?}, success: false}` envelope, 400 VALIDATION_ERROR, 404 NOT_FOUND, 400 INVALID_JSON, 500 INTERNAL_ERROR, health endpoint with DB check

**Visual Feedback (FR49-FR53):** All actions within 100ms, responsive layout, mobile stacks vertically, focus indicators on interactive elements, dark mode via system preference

**Error Handling (FR54-FR60):** Toast for API errors, dismissible close button, auto-dismiss after 5s, error boundary with recovery, AbortController cleanup, no crash on network error, clearError action

### Non-Functional Requirements (from PRD)

**Performance (NFR1-NFR5):** Page load <1s, UI updates <100ms via optimistic updates, API responses <50ms, minimal bundle (no external state/component libs), consistent with 100 tasks

**Accessibility (NFR6-NFR10):** All interactions keyboard-operable (Tab/Enter/Escape), completion via multiple signals (strikethrough + color), semantic HTML + ARIA labels, WCAG AA contrast, no JS errors in modern browsers

**Maintainability (NFR11-NFR15):** TypeScript throughout with shared types, Zod schemas defined once in lib/validation.ts, max 3-level component tree, explicit Prisma table mapping + indexing, comprehensive test coverage (unit + integration + E2E)

**Security (NFR16-NFR19):** Docker non-root user, strict Zod schemas reject unknown fields, Prisma parameterized queries, no stack traces in API responses

**Deployment (NFR20-NFR25):** Multi-stage Docker build, health check endpoint verifying DB, single-command docker-compose deployment, Prisma singleton with global caching, DATABASE_URL env var configuration, CI/CD pipeline on every push

### Additional Requirements (from Architecture)

- **Project Setup:** Initialize Next.js project using create-next-app with TypeScript, Tailwind CSS, ESLint
- **Database Setup:** Install and configure Prisma ORM with SQLite database
- **Schema Migration:** Create and run initial Prisma migration for todos table
- **API Implementation:** Build REST API endpoints for CRUD operations (`/api/todos`, `/api/todos/[id]`)
- **Type Safety:** Generate TypeScript types from Prisma schema
- **Data Validation:** Implement Zod schemas for request validation
- **Error Handling:** Consistent error response format across all API endpoints
- **Environment Configuration:** Support `.env.local` for local development (SQLite) and `.env.production` for production

### UX Design Requirements

**UX-DR1:** Responsive layout that adapts to mobile (< 640px), tablet (640-1024px), and desktop (> 1024px)
**UX-DR2:** Empty state UI showing helpful message when no todos exist
**UX-DR3:** Loading spinner component during async operations
**UX-DR4:** Toast notification component for success/error messages
**UX-DR5:** Form component for creating/editing todos with input validation feedback
**UX-DR6:** Todo item component showing description, completion status, and action buttons
**UX-DR7:** Visual distinction between completed and active todos (strikethrough + opacity or similar)
**UX-DR8:** Delete confirmation or undo pattern for destructive actions
**UX-DR9:** Keyboard accessibility (tab navigation, enter to submit, escape to cancel)
**UX-DR10:** Color contrast compliance for accessibility (WCAG AA minimum)

### FR Coverage Map

| PRD Requirements | Epic | Stories | Status |
|-----------------|------|---------|--------|
| FR1-FR10: Task Creation | Epic 2, Epic 3 | Story 2.1 (API), Story 3.6 (Form UI) | Done |
| FR11-FR17: Task Viewing | Epic 2, Epic 3 | Story 2.2 (API), Story 3.4 (List), Story 3.1 (Loading), Story 3.3 (Empty) | Done |
| FR18-FR23: Task Completion | Epic 2, Epic 3 | Story 2.3 (API), Story 3.5 (TodoItem toggle) | Done |
| FR24-FR31: Task Editing | Epic 3 | Story 3.5 (TodoItem inline edit) | Done |
| FR32-FR35: Task Deletion | Epic 2, Epic 3 | Story 2.4 (API), Story 3.5 (TodoItem delete) | Done |
| FR36-FR41: Data Persistence | Epic 1 | Stories 1.2-1.4 (Prisma, schema, migration) | Done |
| FR42-FR48: API Contract | Epic 2 | Stories 2.1-2.4 (all endpoints) | Done |
| FR49-FR53: Visual Feedback | Epic 3 | Stories 3.4-3.6 (responsive, focus, dark mode) | Done |
| FR54-FR60: Error Handling | Epic 3, Epic 4 | Story 3.2 (Toast), Story 3.4 (error state), Story 4.3 (E2E) | Done |
| NFR1-NFR5: Performance | All Epics | Optimistic updates, Prisma singleton, minimal bundle | Done |
| NFR6-NFR10: Accessibility | Epic 3 | Stories 3.4-3.6 (ARIA, keyboard, contrast) | Done |
| NFR11-NFR15: Maintainability | Epic 1, Epic 4 | Shared lib/, TypeScript strict, test coverage | Done |
| NFR16-NFR19: Security | Epic 1, Epic 2 | Zod strict, Prisma ORM, Docker non-root | Done |
| NFR20-NFR24: Deployment | Epic 1 | Docker multi-stage, health check, env config | Done |
| NFR25: CI/CD Pipeline | Epic 1 | Story 1.5 — `.github/workflows/ci.yml` | Done |

**Coverage: 60/60 FRs mapped, 25/25 NFRs mapped — 100%**

## Epic List

- **Epic 1:** Project Setup & Infrastructure
- **Epic 2:** Core Todo CRUD Operations
- **Epic 3:** UI Polish & Error Handling
- **Epic 4:** Testing & Quality Assurance

---

## Epic 1: Project Setup & Infrastructure

**Goal:** Initialize the full-stack Todo application with all development tooling, database configuration, and API layer ready for feature development.

**Duration:** Foundation sprint
**Dependencies:** None
**Stories:** 5

### Story 1.1: Initialize Next.js Project with Starter Template

As a developer,
I want to initialize a Next.js project with TypeScript, Tailwind CSS, and ESLint configured,
So that I have a modern development environment ready for feature development.

**Acceptance Criteria:**

**Given** I want to start a new Next.js project
**When** I run `npx create-next-app@latest aine --typescript --tailwind --eslint --yes`
**Then** A new Next.js project is created in the `aine` directory
**And** TypeScript is configured and enabled
**And** Tailwind CSS is available for styling
**And** ESLint is configured for code quality
**And** package.json contains scripts for `dev`, `build`, `start`, and `lint`
**And** The project successfully runs with `npm run dev`
**And** The dev server is accessible at `http://localhost:3000`

**Technical Notes:**
- Use Next.js v16.2.2 or latest compatible
- Enable App Router (default in create-next-app)
- Configure import alias `@/*` for clean imports
- Verify all dependencies install without conflicts

---

### Story 1.2: Set Up Prisma ORM and SQLite Database

As a developer,
I want to install and configure Prisma ORM with SQLite database,
So that I have type-safe database access for todo data.

**Acceptance Criteria:**

**Given** I have a Next.js project with TypeScript
**When** I install Prisma (`npm install @prisma/client prisma -D`)
**Then** Prisma is added to package.json and installed
**And** Running `npx prisma init` creates a `prisma` directory with `schema.prisma`
**And** `.env.local` is updated with `DATABASE_URL="file:./aine.db"`
**And** The database connection is tested successfully
**And** Prisma schema is configured with SQLite provider

**Technical Notes:**
- Use Prisma v7.6.0 or latest
- SQLite database file stored at `./prisma/aine.db`
- `.env.local` is git-ignored
- Prisma client can be imported and used in API routes

---

### Story 1.3: Create Prisma Schema for Todos

As a developer,
I want to define the todo data model in Prisma schema,
So that the database has the structure for storing todos.

**Acceptance Criteria:**

**Given** I have Prisma configured with SQLite
**When** I define the Todo model in `prisma/schema.prisma`
**Then** The schema includes the following fields:
  - `id`: String (primary key, auto-generated)
  - `title`: String (required, max 255 characters)
  - `completed`: Boolean (required, defaults to false)
  - `createdAt`: DateTime (required, auto-set to now)
  - `updatedAt`: DateTime (required, auto-updates)
**And** The model follows naming conventions (lowercase singular)
**And** Running `npx prisma generate` succeeds without errors
**And** Prisma types are generated correctly

**Technical Notes:**
- Use `@id @default(cuid())` for UUID-style IDs
- Add `@updated updatedAt` for auto-update tracking
- Index on `createdAt` for sorting performance

---

### Story 1.4: Run Initial Prisma Migration

As a developer,
I want to create and apply the initial database migration,
So that the todos table is created in the database.

**Acceptance Criteria:**

**Given** I have defined the Todo model in the Prisma schema
**When** I run `npx prisma migrate dev --name init`
**Then** A migration file is created in `prisma/migrations/`
**And** The migration is automatically applied to the database
**And** The SQLite database file `./prisma/aine.db` is created
**And** The todos table exists in the database with all columns
**And** Running `npx prisma studio` opens the database explorer successfully
**And** The migration is tracked in version control

**Technical Notes:**
- Migration file name should reflect the changes (e.g., "init", "create_todos_table")
- All migrations are committed to git in `prisma/migrations/`
- `.env.local` is git-ignored (database file path)

---

### Story 1.5: Set Up CI/CD Pipeline

As a developer,
I want a GitHub Actions CI/CD pipeline that runs lint, tests, and build on every push,
So that code quality is automatically verified before merging.

**Acceptance Criteria:**

**Given** I push code to the main branch or open a pull request
**When** The CI pipeline triggers
**Then** ESLint runs and passes
**And** Jest unit and component tests run and pass
**And** The Next.js production build completes successfully
**And** Playwright E2E tests run against chromium
**And** The E2E job only runs after the lint-test-build job passes

**Technical Notes:**
- Pipeline defined in `.github/workflows/ci.yml`
- Uses Node.js 18 with npm cache
- DATABASE_URL set as environment variable for Prisma operations
- Playwright installs chromium with system dependencies

---

## Epic 2: Core Todo CRUD Operations

**Goal:** Implement the REST API endpoints for creating, reading, updating, and deleting todos.

**Duration:** Main feature sprint
**Dependencies:** Epic 1 (Project Setup & Infrastructure)
**Stories:** 4

### Story 2.1: Create API Endpoint for Creating Todos

As a user,
I want to create a new todo by submitting a form,
So that I can add tasks to my todo list.

**Acceptance Criteria:**

**Given** The API is ready to receive requests
**When** A POST request is sent to `/api/todos` with `{ title: "Buy milk" }`
**Then** A new todo is created in the database
**And** The response returns HTTP 201 (Created)
**And** The response includes the complete todo object with `id`, `title`, `completed: false`, `createdAt`, `updatedAt`
**And** The title is trimmed and validated (not empty, max 255 chars)
**And** Invalid requests return HTTP 400 with error details
**And** The todo persists in the database after the request

**Technical Notes:**
- Use Zod schema for request validation
- API route: `app/api/todos/route.ts`
- Prisma: `await prisma.todo.create({ data: { title } })`
- Return standardized JSON response format

---

### Story 2.2: Create API Endpoint for Listing Todos

As a user,
I want to see all my todos when I open the app,
So that I can review all my tasks.

**Acceptance Criteria:**

**Given** There are todos in the database
**When** A GET request is sent to `/api/todos`
**Then** The response returns HTTP 200 (OK)
**And** The response includes an array of all todos, ordered by `createdAt` (newest first)
**And** Each todo includes `id`, `title`, `completed`, `createdAt`, `updatedAt`
**And** An empty array is returned if no todos exist
**And** The response time is < 100ms for typical usage (< 100 todos)

**Technical Notes:**
- API route: `app/api/todos/route.ts` (GET method)
- Prisma: `await prisma.todo.findMany({ orderBy: { createdAt: 'desc' } })`
- Pagination/filtering deferred to future sprint

---

### Story 2.3: Create API Endpoint for Updating Todo Completion Status

As a user,
I want to mark a todo as complete or incomplete,
So that I can track which tasks I've finished.

**Acceptance Criteria:**

**Given** A todo exists with `id` and `completed: false`
**When** A PUT request is sent to `/api/todos/[id]` with `{ completed: true }`
**Then** The todo's `completed` status is updated in the database
**And** The response returns HTTP 200 (OK)
**And** The response includes the updated todo object
**And** The `updatedAt` timestamp is automatically refreshed
**And** If the todo doesn't exist, HTTP 404 (Not Found) is returned
**And** Invalid requests return HTTP 400 with error details

**Technical Notes:**
- API route: `app/api/todos/[id]/route.ts`
- Prisma: `await prisma.todo.update({ where: { id }, data: { completed } })`
- Support only `{ completed: boolean }` in request body (add other fields in future)

---

### Story 2.4: Create API Endpoint for Deleting Todos

As a user,
I want to delete a todo,
So that I can remove tasks I no longer need.

**Acceptance Criteria:**

**Given** A todo exists with `id`
**When** A DELETE request is sent to `/api/todos/[id]`
**Then** The todo is deleted from the database
**And** The response returns HTTP 200 (OK)
**And** A success message confirms the deletion
**And** If the todo doesn't exist, HTTP 404 (Not Found) is returned
**And** The todo is permanently removed (cannot be recovered)

**Technical Notes:**
- API route: `app/api/todos/[id]/route.ts`
- Prisma: `await prisma.todo.delete({ where: { id } })`
- Consider soft-delete pattern in future sprints for audit trails

---

## Epic 3: UI Polish & Error Handling

**Goal:** Build the frontend UI components and implement comprehensive error handling across the application.

**Duration:** Polish sprint
**Dependencies:** Epic 2 (Core CRUD Operations)
**Stories:** 6

### Story 3.1: Create Loading State Component

As a user,
I want to see a loading indicator when data is being fetched,
So that I know the app is working and haven't lost connection.

**Acceptance Criteria:**

**Given** An API request is in progress
**When** The loading state is displayed
**Then** A spinner component is visible
**And** The spinner clearly communicates that data is loading
**And** Input controls are disabled during loading
**And** The loading state is removed when the request completes (success or error)
**And** The component is reusable across different operations

**Component Location:** `app/components/LoadingSpinner.tsx`
**UX Requirement:** UX-DR3 (Loading spinner component)

---

### Story 3.2: Create Error Toast Notification Component

As a user,
I want to see error messages when something goes wrong,
So that I understand what happened and can take action.

**Acceptance Criteria:**

**Given** An API error occurs
**When** An error toast is displayed
**Then** The toast shows a user-friendly error message
**And** The toast auto-dismisses after 5 seconds
**And** The user can manually dismiss the toast
**And** The toast is visually distinct (e.g., red background)
**And** Multiple toasts can stack vertically
**And** The component is reusable and accessible

**Component Location:** `app/components/Toast.tsx`
**UX Requirement:** UX-DR4 (Toast notification component)

---

### Story 3.3: Create Empty State UI

As a user,
I want to see a friendly message when I have no todos,
So that I understand the app is working but I haven't created tasks yet.

**Acceptance Criteria:**

**Given** The todos list is empty
**When** The empty state is displayed
**Then** A message says something like "No todos yet. Create one to get started!"
**And** The message is encouraging and helpful
**And** An image or icon makes the empty state visually distinct
**And** The empty state is replaced immediately when a todo is created

**Component Location:** `app/components/EmptyState.tsx`
**UX Requirement:** UX-DR2 (Empty state UI)

---

### Story 3.4: Build Todo List Component

As a user,
I want to see my todos displayed in a list on the home page,
So that I can view all my tasks at once.

**Acceptance Criteria:**

**Given** The app loads
**When** todos are fetched from the API
**Then** All todos are displayed in a list
**And** Each todo shows its title and completion status
**And** Completed todos are visually distinct (strikethrough, opacity, different color)
**And** Each todo has "Complete" and "Delete" buttons
**And** The list updates immediately when todos are added, updated, or deleted
**And** The component is responsive on mobile and desktop

**Component Location:** `app/components/TodoList.tsx`
**UX Requirement:** UX-DR2, UX-DR5, UX-DR7

---

### Story 3.5: Build Todo Item Component

As a user,
I want to interact with individual todos,
So that I can mark them complete or delete them.

**Acceptance Criteria:**

**Given** A todo is displayed in the list
**When** I click the "Complete" button
**Then** The todo's completion status toggles
**And** The UI immediately reflects the change
**When** I click the "Delete" button
**Then** A confirmation is shown or the todo is deleted
**And** The todo is removed from the list

**Component Location:** `app/components/TodoItem.tsx`
**UX Requirement:** UX-DR6, UX-DR7, UX-DR8

---

### Story 3.6: Build Todo Form Component

As a user,
I want to create a new todo using a form,
So that I can add tasks to my list.

**Acceptance Criteria:**

**Given** I see a form to create a new todo
**When** I enter a title and submit
**Then** The todo is created and added to the list
**And** The form is cleared and ready for the next todo
**And** The new todo appears at the top of the list
**When** I submit an empty form
**Then** A validation error is shown
**And** The form is not submitted

**Component Location:** `app/components/TodoForm.tsx`
**UX Requirement:** UX-DR5, UX-DR6

---

## Epic 4: Testing & Quality Assurance

**Goal:** Implement comprehensive test coverage and verify application quality.

**Duration:** QA sprint
**Dependencies:** Epic 3 (UI Polish & Error Handling)
**Stories:** 4

### Story 4.1: Write API Unit Tests

As a developer,
I want to test all API endpoints,
So that I can ensure CRUD operations work correctly.

**Acceptance Criteria:**

**Given** I write tests for the API
**When** I run `npm test` (or `npm run test:api`)
**Then** All tests pass
**And** Coverage for `/api/todos` (GET, POST) is > 90%
**And** Coverage for `/api/todos/[id]` (GET, PUT, DELETE) is > 90%
**And** Tests verify success cases and error cases
**And** Tests validate error responses and status codes

**Test Location:** `tests/api/todos.test.ts`
**Framework:** Jest with mock fetch for API client testing, Zod schema unit tests

---

### Story 4.2: Write Component Unit Tests

As a developer,
I want to test React components in isolation,
So that I can ensure they render and behave correctly.

**Acceptance Criteria:**

**Given** I write tests for React components
**When** I run `npm test` (or `npm run test:components`)
**Then** All tests pass
**And** TodoList, TodoItem, TodoForm, LoadingSpinner, Toast, EmptyState are tested
**And** Each component test covers:
  - Rendering with props
  - User interactions (clicks, form submission)
  - Conditional rendering (loading, empty, error states)
**And** Overall component test coverage is > 80%

**Test Location:** `tests/components/*.test.tsx`
**Framework:** Jest + React Testing Library

---

### Story 4.3: Write End-to-End Tests

As a developer,
I want to test complete user flows,
So that I can verify the entire application works together.

**Acceptance Criteria:**

**Given** I write E2E tests
**When** I run `npm run test:e2e`
**Then** All tests pass
**And** Tests cover:
  - Create a todo, view it in the list
  - Mark a todo as complete, see it visually change
  - Delete a todo, see it removed from the list
  - See empty state when no todos exist
  - See error handling when API fails
**And** At least 5 E2E tests pass

**Test Location:** `tests/e2e/*.spec.ts`
**Framework:** Playwright

---

### Story 4.4: Measure and Report Test Coverage

As a developer,
I want to know how much of the application is covered by tests,
So that I can identify gaps and improve quality.

**Acceptance Criteria:**

**Given** All tests are written and passing
**When** I run coverage analysis (`npm test -- --coverage`)
**Then** Test coverage report is generated
**And** Coverage meets minimum 70% for meaningful code
**And** API endpoint coverage is > 90%
**And** Component coverage is > 80%
**And** Coverage report is saved and documented

**Deliverable:** Coverage report in CI/CD pipeline or documentation

---

## Implementation Notes

### Epic Dependencies

```
Epic 1: Project Setup & Infrastructure
  └─> Epic 2: Core CRUD Operations
        └─> Epic 3: UI Polish & Error Handling
              └─> Epic 4: Testing & Quality Assurance
```

### Technology Stack (from Architecture)

- **Frontend:** React with TypeScript, Tailwind CSS
- **Backend:** Next.js API routes, Prisma ORM
- **Database:** SQLite (development), PostgreSQL (production ready)
- **Testing:** Jest, React Testing Library, Playwright
- **Build:** Turbopack (dev), Webpack (prod)

### Key Architectural Patterns

- **API Response Format:** `{ data: {...}, success: boolean }`
- **Error Response Format:** `{ error: { message, code }, success: false }`
- **State Management:** React Context + Custom Hooks
- **Validation:** Zod schemas for API requests

### Definition of Done

Each story must include:
- [x] Code implementation following patterns
- [x] Tests (unit or E2E as appropriate)
- [x] TypeScript type safety with strict mode
- [x] Error handling with user-friendly messages
- [x] Responsive design (mobile + desktop)
- [x] Accessibility basics (contrast, keyboard nav, ARIA)
- [x] Code review approval
- [x] Merged to main branch
