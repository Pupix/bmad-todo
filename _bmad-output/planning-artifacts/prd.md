---
stepsCompleted: ["step-01-init", "step-02-discovery", "step-02b-vision", "step-02c-executive-summary", "step-03-success", "step-04-journeys", "step-05-domain", "step-06-innovation", "step-07-project-type", "step-08-scoping", "step-09-functional", "step-10-nonfunctional", "step-11-polish", "step-12-complete"]
inputDocuments: ["/Users/robert/dev/aine/_bmad-output/planning-artifacts/product-brief.md"]
workflowType: 'prd'
project_name: aine
user_name: Robert
date: 2026-04-07
communication_language: English
document_output_language: English
classification:
  projectType: "Web App + API Backend"
  domain: "General (Productivity)"
  complexity: "Low"
  projectContext: "Greenfield"
---

# Product Requirements Document - aine

**Author:** Robert
**Date:** 2026-04-07

## Executive Summary

Aine is a personal task management application built for individuals who value clarity and speed over feature density. The product delivers a focused experience around a single purpose: capturing, viewing, completing, and removing tasks with zero friction. Rather than competing with heavyweight productivity suites, Aine occupies the space between a mental note and a full project management tool — a place where tasks are recorded in seconds and resolved just as fast. The target user is anyone who wants to track what they need to do without configuring projects, labels, priorities, or workflows. Success is measured by whether a user can open the application, add a task, and manage their list without hesitation or confusion, and whether the data they entrust to the application persists reliably across every session.

The implementation is a full-stack TypeScript application built on Next.js 16 with React 19, backed by Prisma 7.6 with SQLite for lightweight persistent storage. The frontend uses Tailwind CSS 4 for responsive styling, React Context with a custom `useTodos` hook for state management, and optimistic updates for instantaneous feedback. The backend exposes a small REST API surface with Zod-validated request handling and structured error responses. Docker containerization provides a reproducible deployment path.

### What Makes This Special

The defining quality of Aine is **deliberate restraint**. Every architectural and product decision serves simplicity: a single data model with five fields, a four-endpoint API, optimistic UI updates that make the interface feel immediate, and a component tree shallow enough to understand in minutes. The application earns trust not through feature count but through reliability, speed, and transparency. Completed tasks are visually distinct through strikethrough styling rather than hidden — respecting the user's awareness of what they have accomplished. The architecture is intentionally extensible (the data model supports `updatedAt` for audit trails, the API supports sorting and filtering parameters, the database adapter pattern allows swapping SQLite for PostgreSQL) without prematurely implementing any of those extensions. This is a product that does one thing and does it well.

## Project Classification

- **Project Type:** Web App (responsive, browser-based) + REST API backend
- **Domain:** Productivity (General)
- **Complexity:** Low
- **Project Context:** Greenfield

## Success Criteria

### User Success

Users can immediately understand and use the application without documentation, onboarding flows, or tutorials. The interface communicates available actions through standard web conventions: a text input with an "Add" button, checkboxes for completion, explicit "Edit" and "Delete" buttons on each item. Users experience instant visual feedback when they create, toggle, edit, or delete tasks — the UI updates optimistically before the server confirms, ensuring the interface never feels sluggish. Completed tasks are visually distinct through strikethrough text and muted color, making task status immediately apparent at a glance. The application works equally well on desktop and mobile browsers, adapting its layout without breaking functionality or readability.

### Technical Success

The application persists all user data reliably to an SQLite database through Prisma ORM — no data loss on page refresh, browser close, or server restart. The frontend and backend are cleanly decoupled through a well-defined REST API contract with consistent JSON response envelopes (`{ data, success }` for success; `{ error: { message, code, details }, success }` for failure). All request bodies and query parameters are validated with Zod schemas before processing. Error handling prevents broken states: API errors surface as toast notifications, optimistic updates roll back on failure, and the error boundary catches unhandled exceptions with a recovery action. The application functions correctly across modern desktop and mobile browsers without layout breakage or interaction failures.

### Code and Craftsmanship

The codebase demonstrates clear separation of concerns: API routes handle HTTP and validation, Prisma handles persistence, the `useTodos` hook encapsulates all state management and API communication, and presentational components remain stateless where possible. TypeScript is used throughout with strict typing — shared interfaces (`Todo`, `ApiResponse<T>`) ensure frontend-backend alignment. Code is readable, maintainable, and avoids unnecessary abstraction. The component tree is flat and discoverable: `TodoProvider` > `TodoForm` + `TodoList` > `TodoItem`, with `EmptyState`, `LoadingSpinner`, and `Toast` as utility components. No over-engineering — the solution matches the problem scope. The architecture is simple enough that a new developer can understand the entire system in a single reading session.

## Product Scope

### MVP - Minimum Viable Product

Core task management functionality delivered in v1:

- Create new tasks with a text description (1-255 characters)
- View a complete list of all tasks, sorted by creation date (newest first)
- Edit task titles inline with save/cancel and keyboard shortcuts (Enter/Escape)
- Toggle task completion status via checkbox
- Delete tasks with immediate removal from the list
- Persist all changes to SQLite via Prisma ORM across sessions
- Display formatted creation timestamp for each task
- Responsive design for desktop and mobile browsers using Tailwind CSS 4
- Graceful handling of empty state (no tasks), loading state (spinner), and error states (toast notifications)
- Dark mode support via system preference detection
- Optimistic UI updates with rollback on API failure
- Zod validation on both client and server
- Docker containerization with health checks for deployment
- Health check endpoint for operational monitoring

### Growth Features (Post-MVP)

Features considered for future iterations but explicitly excluded from v1:

- User accounts and authentication
- Multi-user access and collaboration
- Task prioritization and custom ordering
- Due dates, deadlines, and reminders
- Task categories, tags, or labels
- Recurring tasks
- Search and filtering beyond sort order
- Drag-and-drop reordering
- Notifications (push, email)
- Data export/import

### Vision (Future)

The architecture supports extensibility without redesign. The Prisma schema can add user relations for multi-tenancy. The API response envelope is already standardized for pagination and metadata. The `useTodos` hook can be extended with additional filter/sort state. The Docker deployment path can scale to PostgreSQL by swapping the Prisma adapter. Authentication, sharing, and advanced task metadata can be layered onto the current foundation without disrupting the core experience.

## User Journeys

### Journey 1: First-Time User — Adding and Managing Tasks

Alex opens the Aine todo app for the first time after hearing about it from a colleague. The screen loads quickly and shows a clean, empty interface with a prominent input field and an "Add" button at the top.

**Opening Scene:** The page loads with a centered layout. A bold "Todo List" heading with a subtitle ("Organize your tasks and stay productive") anchors the header. Below it, a text input with placeholder text "Add a new todo..." and an "Add" button are immediately visible. The main area shows an empty state: a clipboard icon, "No todos yet" heading, and "Create your first todo to get started" message. The interface communicates exactly what to do without any instruction.

**Rising Action:** Alex types "Buy groceries" into the input field and clicks "Add." The button briefly shows "Adding..." while the request processes, then the new task appears at the top of the list with a checkbox, the title, a formatted timestamp, an "Edit" button, and a "Delete" button. The input field clears and refocuses automatically. Encouraged, Alex adds two more tasks: "Review pull request" and "Schedule dentist appointment." Each appears instantly at the top of the list.

**Climax:** Alex clicks the checkbox next to "Buy groceries." The text immediately changes to strikethrough with muted gray color — the optimistic update fires before the server even responds. The visual distinction between completed and active tasks is unmistakable. Alex then clicks "Edit" on "Schedule dentist appointment," the item switches to an inline editing mode with a text input, and Alex changes it to "Call dentist office" and presses Enter to save. The title updates in place.

**Resolution:** Alex closes the browser tab, opens it again an hour later, and every task is exactly where it was left — same completion states, same order. The application proved its reliability on first use.

**Capabilities Required:**
- Task creation with client-side validation and server persistence
- Optimistic UI updates for completion toggle
- Inline title editing with keyboard shortcuts
- Formatted timestamp display
- Session persistence via SQLite database
- Empty state display for first-time experience
- Loading state with spinner during initial data fetch
- Auto-focus and auto-clear of input after task creation

### Journey 2: Daily User — Routine Task Management Under Error Conditions

Alex uses Aine daily to manage a running list of 15-20 tasks. Today, the network is intermittent.

**Opening Scene:** Alex opens the app. A loading spinner with "Loading todos..." appears briefly while the API fetches the task list. Within moments, the full list renders — completed tasks shown with strikethrough text and muted color, active tasks in crisp dark text. The list is sorted newest-first.

**Rising Action:** Alex checks off three completed tasks in quick succession. Each checkbox click triggers an immediate visual update (optimistic) while the API call happens in the background. Alex then tries to add a new task but submits an empty string — the form shows an inline validation error: "Please enter a todo title." Alex corrects it, types a valid title, and the task is created successfully.

**Climax:** Alex deletes an old task. The item vanishes from the list optimistically. However, the network drops and the DELETE request fails. The deleted task reappears in the list (rollback), and a red toast notification slides in from the bottom-right corner: "Failed to delete todo." Alex can dismiss the toast or wait for it to auto-dismiss after 5 seconds.

**Resolution:** The network recovers. Alex retries the delete and it succeeds. Despite the transient failure, no data was lost and the UI never entered an inconsistent state. The optimistic update pattern with rollback ensured the user always saw accurate data.

**Capabilities Required:**
- Loading state with spinner and message
- Optimistic updates with rollback on API failure
- Client-side form validation (empty string, max length)
- Toast notification system (error variant with dismiss and auto-dismiss)
- Checkbox-based completion toggle
- Delete with optimistic removal and error recovery
- Consistent data state across network interruptions
- Sorted task list display

## Web App Technical Architecture

### Application Model

Aine is a Single Page Application (SPA) built on Next.js 16 with React 19. The architecture uses Next.js App Router with server-side rendering for the initial page load, then manages all subsequent interactions client-side through React Context and the `useTodos` custom hook. API routes are co-located within the Next.js application at `/api/todos` and `/api/todos/[id]`, eliminating the need for a separate backend service.

**Key Architectural Decisions:**
- **Framework:** Next.js 16 (App Router) with React 19 and TypeScript
- **Styling:** Tailwind CSS 4 with dark mode via system preference, responsive breakpoints for mobile/desktop
- **State Management:** React Context (`TodoContext`) + `useTodoState` hook — no external state library. Optimistic updates for all mutations with automatic rollback on failure
- **Data Layer:** Prisma 7.6 ORM with `@prisma/adapter-better-sqlite3` for SQLite. Singleton client pattern with global caching in development to survive hot reloads
- **Validation:** Zod schemas (`createTodoSchema`, `updateTodoSchema`, `querySchema`, `idSchema`) validate all API inputs server-side. Client-side validation in `TodoForm` for immediate feedback
- **API Design:** RESTful JSON API with consistent response envelope. `GET /api/todos` (list with sort), `POST /api/todos` (create), `GET /api/todos/:id` (read), `PUT /api/todos/:id` (update), `DELETE /api/todos/:id` (delete), `GET /api/health` (health check)
- **Error Handling:** Structured error responses with `message`, `code`, and optional `details`. Zod validation errors return 400 with issue details. Not-found errors return 404. Prisma P2025 errors (record not found during update/delete) handled to prevent TOCTOU races. Client-side errors surface via Toast component
- **Deployment:** Multi-stage Docker build (builder, deps, runtime) with non-root user, health checks, and docker-compose orchestration

### Performance Targets

- **Initial page load:** Under 1 second (HTML + CSS + JavaScript + initial data fetch)
- **Task action UI updates:** Within 100ms of user interaction (optimistic updates ensure this)
- **Backend API response time:** Under 50ms for CRUD operations under normal load (SQLite local I/O)
- **Application bundle:** Minimal — no external state management library, no component library, utility-first CSS
- **Scalability:** Application maintains consistent performance with up to 100 tasks in a single user's list

### Browser Support

Modern browsers only — Chrome, Firefox, Safari, Edge (current and one previous major version). No Internet Explorer or legacy browser support. The application uses modern JavaScript features (async/await, optional chaining, AbortController) and modern CSS features (Tailwind CSS 4, CSS custom properties, dark mode media queries).

### Accessibility

- **Keyboard navigation:** All core interactions (add task, toggle checkbox, edit, save, cancel, delete, dismiss toast) are operable via keyboard. Tab navigation follows logical order. Enter submits forms and saves edits. Escape cancels editing
- **Screen readers:** Semantic HTML throughout (`form`, `ul`/`li`, `article`, `section`, `button`). ARIA labels on all interactive elements (`aria-label` on checkboxes, buttons, inputs). `role="alert"` on error boundary and toast notifications. `role="status"` on loading spinner. `aria-live="polite"` on form validation errors. `sr-only` class for screen-reader-only labels
- **Visual accessibility:** Completion status conveyed through multiple signals (strikethrough text + muted color, not color alone). Focus rings on all interactive elements. Sufficient color contrast between text and backgrounds in both light and dark modes
- **Responsive design:** Layout adapts from single-column mobile to wider desktop. Touch targets appropriately sized. Form layout stacks vertically on small screens, aligns horizontally on larger screens

## Project Scoping & Phased Development

### MVP Strategy & Philosophy

**MVP Approach:** Experience MVP — deliver the core value proposition with minimal scope but polished execution. The goal is to prove that simplicity, speed, and reliability create a compelling task management experience that justifies its existence alongside feature-rich competitors. Every feature included in v1 must directly support one of the four core actions (create, view, complete, delete) or the foundational qualities (persistence, responsiveness, error resilience).

**Resource Requirements:** Solo developer or small team (1-2 full-stack developers). Low infrastructure complexity — SQLite eliminates external database provisioning. Docker containerization simplifies deployment. Self-contained scope achievable in 1-2 sprints.

### MVP Feature Set (Phase 1)

**Core User Journeys Supported:**
- First-Time User: Clean empty state with clear affordances teaches the interface without documentation
- Daily User: Reliable task CRUD with optimistic updates and error recovery supports routine use

**Must-Have Capabilities:**
- Task creation with text input and Zod validation (1-255 characters)
- Task list display sorted by creation date (newest first) with configurable sort
- Task completion toggle via checkbox with optimistic update
- Task title inline editing with save/cancel and keyboard shortcuts
- Task deletion with optimistic removal and rollback on failure
- Session persistence via SQLite database through Prisma ORM
- Formatted creation timestamp display on each task
- Responsive layout for desktop and mobile (Tailwind CSS 4 responsive breakpoints)
- Dark mode support via system color scheme preference
- Empty state messaging with icon and descriptive text
- Loading state spinner with message during data fetch
- Error state toast notifications with dismiss and auto-dismiss
- Error boundary with recovery action for unhandled exceptions
- Client-side form validation with inline error messages
- Server-side request validation with structured error responses
- Health check endpoint for operational monitoring
- Docker containerization with multi-stage build and docker-compose

### Post-MVP Development

**Phase 2 (Growth):**
- User accounts and authentication (architecture already isolates data model for future user relations)
- Multi-device sync via user accounts
- Task filtering by completion status
- Task sorting controls exposed in the UI
- Basic data export (JSON/CSV)

**Phase 3 (Expansion):**
- Multi-user collaboration and shared lists
- Advanced task metadata (due dates, priorities, tags)
- Mobile application (React Native, leveraging existing API)
- Task templates and recurring tasks
- Push notifications for due dates

**Phase 4 (Platform):**
- API access for third-party integrations
- Webhook support for automation
- Calendar integration
- Advanced search with full-text indexing

### Risk Mitigation

**Technical Risks:**
- *Optimistic update consistency:* The primary risk is that optimistic updates could leave the UI in an inconsistent state if rollback fails. **Mitigation:** The `useTodos` hook captures original state before mutation and restores it on error. Error state surfaces via toast notification so the user is always informed.
- *SQLite concurrency:* SQLite handles one writer at a time. Under multi-user scenarios this becomes a bottleneck. **Mitigation:** SQLite is appropriate for the single-user MVP. The Prisma adapter pattern allows swapping to PostgreSQL for Phase 2 without application code changes.
- *Bundle size growth:* As features are added, bundle size could impact initial load performance. **Mitigation:** The current stack avoids external state management and component libraries. Future additions should be evaluated for bundle impact and code-split where possible.

**Product Risks:**
- *Perceived simplicity as limitation:* Users may dismiss the app as too basic. **Mitigation:** The MVP validates whether simplicity is a feature or a liability. User feedback after launch determines whether Phase 2 adds complexity or doubles down on minimalism.
- *Data loss anxiety:* Without visible save confirmation, users may worry data is not persisted. **Mitigation:** Optimistic updates make the UI feel immediate. The health check endpoint and Docker health checks ensure operational reliability. Error toasts inform users when persistence actually fails.

**Resource Risks:**
- If development capacity is reduced, scope can be trimmed: remove inline editing (keep create/complete/delete only), remove dark mode, remove Docker containerization (deploy directly), or simplify error handling to browser alerts.

## Functional Requirements

Functional requirements define the capabilities the product must have. Each requirement is implementation-agnostic and testable.

### Task Creation

- **FR1:** Users can create a new task by entering a text description into an input field and submitting the form
- **FR2:** The system validates that the task title is not empty and does not exceed 255 characters before submission
- **FR3:** If validation fails, the system displays an inline error message below the input field without clearing the user's input
- **FR4:** Upon successful creation, the new task immediately appears at the top of the task list (newest first)
- **FR5:** The system assigns a unique identifier (UUID), a `createdAt` timestamp, and an `updatedAt` timestamp to each new task
- **FR6:** New tasks are created with `completed` status set to `false` by default
- **FR7:** After successful creation, the input field clears and refocuses for rapid sequential entry
- **FR8:** The submit button displays a loading state ("Adding...") while the creation request is in progress
- **FR9:** Users can add multiple tasks in sequence without page reload
- **FR10:** If the API request fails during creation, the system displays an error message and does not add the task to the list

### Task Viewing

- **FR11:** Users can view a complete list of all their tasks on the home screen
- **FR12:** The system displays tasks in a vertical list format with clear visual separation between items
- **FR13:** Each task displays: a completion checkbox, the task title, a formatted creation timestamp, an edit button, and a delete button
- **FR14:** Tasks are sorted by creation date in descending order (newest first) by default
- **FR15:** The API supports configurable sorting by `createdAt`, `title`, or `completed` status in ascending or descending order
- **FR16:** Users can see an empty state with an icon, heading ("No todos yet"), and description ("Create your first todo to get started") when no tasks exist
- **FR17:** The system displays a loading spinner with the message "Loading todos..." during the initial data fetch

### Task Completion

- **FR18:** Users can toggle a task's completion status by clicking/tapping the checkbox next to the task
- **FR19:** Completed tasks display with strikethrough text styling and muted text color
- **FR20:** Active (incomplete) tasks display in standard text weight and color
- **FR21:** The completion status change occurs instantly in the UI (optimistic update) before the server confirms
- **FR22:** If the server request fails, the completion status reverts to its previous value (rollback)
- **FR23:** Completed and active tasks remain in the same list (completed tasks are not hidden or separated)

### Task Editing

- **FR24:** Users can edit a task's title by clicking the "Edit" button or clicking on the task title text
- **FR25:** Editing transitions the task into an inline edit mode with a text input pre-populated with the current title
- **FR26:** Users can save edits by clicking the "Save" button or pressing the Enter key
- **FR27:** Users can cancel edits by clicking the "Cancel" button or pressing the Escape key
- **FR28:** Cancelling editing restores the original title without making an API call
- **FR29:** If the edited title is unchanged from the original, no API call is made
- **FR30:** The edited title is trimmed of leading/trailing whitespace before saving
- **FR31:** While in edit mode, the completion checkbox is disabled to prevent conflicting actions

### Task Deletion

- **FR32:** Users can delete a task by clicking the "Delete" button on the task item
- **FR33:** The deleted task is immediately removed from the list (optimistic update)
- **FR34:** If the server request fails, the deleted task reappears in the list (rollback) and an error toast is displayed
- **FR35:** Deleting a task that has already been deleted by another process returns a 404 error handled gracefully

### Data Persistence

- **FR36:** The system persists all task data to an SQLite database via Prisma ORM
- **FR37:** Tasks remain available after the user closes and reopens the browser
- **FR38:** Tasks remain available after the user refreshes the page
- **FR39:** Task creation, completion toggle, title editing, and deletion are all persisted to the database
- **FR40:** The system synchronizes task state between the frontend and backend on initial page load
- **FR41:** The database schema includes an index on `createdAt` for efficient sorted queries

### API Contract

- **FR42:** All successful API responses follow the envelope format `{ data: T, success: true }`
- **FR43:** All error API responses follow the envelope format `{ error: { message, code, details? }, success: false }`
- **FR44:** Validation errors return HTTP 400 with code `VALIDATION_ERROR` and Zod issue details
- **FR45:** Not-found errors return HTTP 404 with code `NOT_FOUND`
- **FR46:** Invalid JSON request bodies return HTTP 400 with code `INVALID_JSON`
- **FR47:** Unhandled server errors return HTTP 500 with code `INTERNAL_ERROR`
- **FR48:** The `GET /api/health` endpoint returns HTTP 200 with status "ok" and a timestamp when the database is reachable, or HTTP 503 when it is not

### Visual Feedback and Responsiveness

- **FR49:** All task actions (create, complete, edit, delete) provide immediate visual feedback within 100ms
- **FR50:** The application layout adapts between desktop and mobile screen sizes using responsive breakpoints
- **FR51:** On mobile, the form input and submit button stack vertically; on desktop, they align horizontally
- **FR52:** All interactive elements (buttons, checkboxes, input fields) have visible focus indicators for keyboard navigation
- **FR53:** The application supports dark mode, automatically matching the system color scheme preference

### Error Handling and Resilience

- **FR54:** The system displays a toast notification for errors that occur during API operations
- **FR55:** Error toast notifications can be dismissed by clicking the close button
- **FR56:** Error toast notifications for non-persistent errors auto-dismiss after 5 seconds
- **FR57:** The application includes an error boundary that catches unhandled exceptions and displays a recovery UI with "Something went wrong" message and a "Try again" button
- **FR58:** The `useTodos` hook uses an AbortController to cancel in-flight API requests when the component unmounts, preventing state updates on unmounted components
- **FR59:** Network errors do not cause the application to crash or enter an unrecoverable state
- **FR60:** The `clearError` action allows programmatic dismissal of the current error state

## Non-Functional Requirements

Non-functional requirements specify quality attributes and measurable performance criteria.

### Performance

- **NFR1:** Initial page load completes in under 1 second, including HTML, CSS, JavaScript, and initial data fetch from the API
- **NFR2:** Task action UI updates (create, complete, edit, delete) occur within 100ms of user interaction through optimistic update patterns
- **NFR3:** Backend API responses for CRUD operations complete in under 50ms under normal load (single-user, fewer than 100 tasks)
- **NFR4:** Application JavaScript bundle size stays under 200KB gzipped for the initial page load by avoiding external state management and component libraries
- **NFR5:** The application maintains consistent performance with up to 100 tasks in a single user's list without scroll jank or interaction delay

### Accessibility

- **NFR6:** All core interactions (add task, toggle completion, edit title, save/cancel edit, delete task, dismiss toast) are operable via keyboard using Tab, Enter, Escape, and standard navigation keys
- **NFR7:** Task completion status is conveyed through multiple visual signals: strikethrough text and muted color (not color alone), ensuring accessibility for color-blind users
- **NFR8:** All form inputs, buttons, and interactive elements include semantic HTML elements and ARIA labels (`aria-label`, `role="alert"`, `role="status"`, `aria-live="polite"`) for screen reader compatibility
- **NFR9:** Color contrast between text and backgrounds in both light and dark modes meets WCAG AA standard (minimum 4.5:1 ratio for normal text, 3:1 for large text and UI components)
- **NFR10:** The application renders without JavaScript errors in modern browsers (Chrome, Firefox, Safari, Edge — current and one previous major version)

### Maintainability

- **NFR11:** The codebase uses TypeScript throughout with shared type definitions (`Todo`, `ApiResponse<T>`, `ApiSuccessResponse<T>`, `ApiErrorResponse`) to enforce frontend-backend contract alignment
- **NFR12:** Validation schemas are defined once in `lib/validation.ts` and reused across all API routes, ensuring consistent input validation rules
- **NFR13:** The component tree maintains a maximum depth of 3 levels (Provider > List/Form > Item) with clear separation between container and presentational components
- **NFR14:** The Prisma schema uses explicit table mapping (`@@map("todos")`) and indexing (`@@index([createdAt])`) for database clarity and query performance
- **NFR15:** The codebase includes comprehensive test coverage: unit tests for components (Jest + React Testing Library), API client and validation tests (Jest), and end-to-end tests (Playwright)

### Security

- **NFR16:** The Docker runtime uses a non-root user (`nextjs:nodejs` with UID 1001) to minimize container privilege
- **NFR17:** API request bodies are validated with strict Zod schemas (`.strict()` mode rejects unknown properties) to prevent injection of unexpected fields
- **NFR18:** The Prisma ORM parameterizes all database queries, preventing SQL injection
- **NFR19:** The application does not expose stack traces, internal error details, or database structure in API error responses to end users — errors are logged server-side via `console.error`

### Deployment and Operations

- **NFR20:** The application is containerized with a multi-stage Docker build (builder, deps, runtime) that produces a minimal production image
- **NFR21:** The Docker container includes a health check endpoint (`GET /api/health`) that verifies database connectivity and returns operational status
- **NFR22:** Docker Compose configuration provides a single-command deployment (`docker compose up`) with persistent volume mounting for the SQLite database, environment variable configuration, and automatic restart policy
- **NFR23:** The Prisma database client uses a singleton pattern with global caching in development to prevent connection pool exhaustion during hot module reloads
- **NFR24:** The application reads database configuration from the `DATABASE_URL` environment variable, supporting different database paths across development, testing, and production environments
- **NFR25:** A CI/CD pipeline automatically runs lint, unit tests, build, and E2E tests on every push to main and pull request, preventing regressions from reaching production

## Document Completion Status

This PRD is complete and covers all sections required by the BMAD workflow:

- [x] Executive Summary with "What Makes This Special"
- [x] Project Classification
- [x] Success Criteria (User Success, Technical Success, Code & Craftsmanship)
- [x] Product Scope (MVP, Growth Features, Vision)
- [x] User Journeys (2 journeys with narrative arc and capabilities required)
- [x] Web App Technical Architecture (Application Model, Performance Targets, Browser Support, Accessibility)
- [x] Project Scoping & Phased Development (MVP Strategy, Feature Set, Post-MVP, Risk Mitigation)
- [x] Functional Requirements (FR1-FR60)
- [x] Non-Functional Requirements (NFR1-NFR25)

**Document Status:** Complete
**Ready for:** Architecture design, epic/story creation, implementation review
