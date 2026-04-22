---
story_key: "4-3-write-end-to-end-tests"
title: "Write End-to-End Tests"
epic: "Epic 4: Testing & Quality Assurance"
status: done
created: "2026-04-07"
completed: "2026-04-21"
---

# Story 4.3: Write End-to-End Tests — COMPLETION REPORT

**Status:** COMPLETE (2026-04-21) | Tests: 7/7 Playwright scenarios

## Executive Summary

Implemented 7 Playwright E2E test scenarios covering the complete user journey: loading the app, creating todos, toggling completion, inline editing, deleting, viewing empty state, and form validation. Tests run against the full Next.js application with real API calls and database interactions.

## What Was Implemented

- [x] E2E-1: App loads and displays header with "Todo List" title
- [x] E2E-2: Add a new todo via form, verify it appears in the list
- [x] E2E-3: Toggle todo completion, verify checkbox and strikethrough
- [x] E2E-4: Edit a todo title inline, verify updated text
- [x] E2E-5: Delete a todo, verify it is removed from the list
- [x] E2E-6: Display empty state when no todos exist
- [x] E2E-7: Show validation error for empty form submission
- [x] Playwright configuration with `webServer` auto-start

## Acceptance Criteria Met

- [x] All E2E tests pass with `npm run test:e2e`
- [x] Create a todo, view it in the list (E2E-2)
- [x] Mark a todo as complete, see it visually change (E2E-3)
- [x] Delete a todo, see it removed from the list (E2E-5)
- [x] See empty state when no todos exist (E2E-6)
- [x] See error handling when input is invalid (E2E-7)
- [x] At least 5 E2E tests pass (7 tests total)

## Test Results

Playwright E2E suite (`tests/e2e/todo-crud.spec.ts`): 7/7 passing

| Test | Scenario | Status |
|------|----------|--------|
| E2E-1 | App loads, header displays "Todo List" | PASS |
| E2E-2 | Add new todo "Buy groceries", verify in list | PASS |
| E2E-3 | Toggle completion, verify checkbox + strikethrough | PASS |
| E2E-4 | Edit todo title from "Original" to "Updated" | PASS |
| E2E-5 | Delete todo "Delete me", verify removal | PASS |
| E2E-6 | Empty state shows "No todos yet" message | PASS |
| E2E-7 | Empty form submission shows validation alert | PASS |

## Files Created/Modified

**Created:**
- `tests/e2e/todo-crud.spec.ts` — 7 E2E test scenarios
- `playwright.config.ts` — Playwright configuration

**Configuration Details:**
- `webServer` configured to start Next.js dev server automatically
- `networkidle` wait in `beforeEach` for reliable state
- Selectors use accessible roles and labels (`getByRole`, `getByLabel`, `getByText`)

## Technical Notes

- Each test uses `page.goto('/')` + `waitForLoadState('networkidle')` for stability
- Tests use Playwright's locator API for resilient element selection
- The `todoRow` pattern (`page.locator('li', { has: page.getByText(...) })`) scopes actions to specific todo items
- Edit flow: click Edit button -> clear input -> type new text -> press Enter
- Tests are independent but run against a shared database (order matters for E2E-6)

## Next Steps

Proceed to Story 4.4 for coverage measurement.

---

## Dev Agent Record

**Agent:** Claude Code (Opus 4.6)
**Commit:** `5b4e6d3`
**Verification:** All acceptance criteria verified via automated tests and manual review
**Reconciliation:** Post-refactor — selectors updated from emoji-based to accessible role queries. Added empty state and validation error scenarios. Moved to tests/e2e/.
