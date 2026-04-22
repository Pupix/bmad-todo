# Contributing to aine

## Development Setup

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env.local

# Initialize database
npx prisma generate
npx prisma migrate dev

# Start development server
npm run dev
```

## Development Workflow

This project uses **Spec-Driven Development (SDD)** with the BMAD framework. See [docs/sdd-with-bmad.md](docs/sdd-with-bmad.md) for the full process.

### Before Writing Code

1. Check the relevant BMAD artifacts in `_bmad-output/` for context
2. Ensure your change aligns with the architecture decisions
3. If adding a new feature, create a story with acceptance criteria first

### Code Quality

- **TypeScript strict mode** — No `any` types, proper null checks
- **ESLint** — Run `npm run lint` before committing
- **Tests required** — All changes must have corresponding tests
- **Coverage threshold** — 80% branches, 85% functions, 90% lines/statements (current: 99.23% statements, 91.76% branches)

### Commit Conventions

Use conventional commits:

```
type(scope): subject

Types: feat, fix, refactor, test, docs, style, chore
Scope: api, components, hooks, lib, tests, infra
```

Examples:
```
feat(components): add success variant to Toast component
fix(api): handle Prisma P2025 error in DELETE endpoint
test(e2e): add empty state validation scenario
docs: update README with API documentation
```

### Testing

```bash
npm test              # Unit + component tests
npm run test:coverage # With coverage report
npm run test:e2e      # Playwright E2E tests
```

- Component tests go next to the component: `app/components/Foo.test.tsx`
- API/validation tests go in `tests/api/`
- E2E tests go in `tests/e2e/`

### Project Structure

```
app/            # Next.js App Router (pages, API routes, components)
lib/            # Shared utilities (db, types, validation, api client)
hooks/          # Custom React hooks (useTodos, useApi, useLocalStorage)
tests/          # API and E2E tests
_bmad-output/   # BMAD planning and implementation artifacts
docs/           # Project documentation
```

### Architecture Patterns

- **Prisma singleton** in `lib/db.ts` — never instantiate PrismaClient elsewhere
- **Shared validation** in `lib/validation.ts` — Zod schemas used by both API and frontend
- **React Context** via `hooks/useTodos.ts` — all todo state flows through TodoContext
- **API response format** — Always `{data, success: true}` or `{error: {message, code}, success: false}`
- **Optimistic updates** with rollback — capture original state before mutating
