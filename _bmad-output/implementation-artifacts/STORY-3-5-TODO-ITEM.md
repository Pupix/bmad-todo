---
story_key: "3-5-build-todo-item-component"
title: "Build Todo Item Component"
epic: "Epic 3: UI Polish & Error Handling"
status: done
created: "2026-04-07"
completed: "2026-04-07"
---

# Story 3.5: Build Todo Item Component — COMPLETION REPORT

**Status:** COMPLETE (2026-04-07) | Tests: 14/14 passing

## Executive Summary

Built the `TodoItem` component with inline editing, completion toggle via checkbox, delete action, and visual distinction between active and completed todos. Supports keyboard navigation (Enter to save, Escape to cancel) and includes timestamps formatted via `lib/utils.ts`.

## What Was Implemented

- [x] `TodoItem` component rendering title, checkbox, timestamp, edit/delete buttons
- [x] Completion toggle via checkbox (calls `updateTodo` with toggled `completed`)
- [x] Delete action via button (calls `deleteTodo` with todo ID)
- [x] Inline edit mode: click Edit or title to enter, type new title, Enter to save
- [x] Escape key cancels edit and restores original title
- [x] Strikethrough + muted text for completed todos (`line-through text-gray-500`)
- [x] Normal text styling for active todos (`text-gray-900`)
- [x] Formatted creation date via `formatDate()` from `lib/utils.ts`
- [x] Full ARIA labels on checkbox, edit button, delete button
- [x] Dark mode support throughout

## Acceptance Criteria Met

- [x] Clicking checkbox toggles completion status with immediate UI update
- [x] Clicking Delete removes the todo from the list
- [x] Completed todos are visually distinct (strikethrough + opacity)
- [x] Edit mode with save/cancel functionality

## Test Results

Component tests (`app/components/TodoItem.test.tsx`): 14/14 passing
- Renders todo title
- Renders unchecked checkbox for incomplete todo
- Renders checked checkbox for completed todo
- Calls updateTodo when checkbox is toggled
- Calls deleteTodo when delete button is clicked
- Applies strikethrough styling when completed
- Applies normal styling when not completed
- Renders timestamp
- Has proper accessibility attributes on checkbox
- Has proper accessibility attributes on delete button
- Enters edit mode when edit button clicked
- Saves edited title on Enter
- Cancels edit on Escape
- Does not save if title unchanged

## Files Created/Modified

**Created:**
- `app/components/TodoItem.tsx` — TodoItem component with edit/toggle/delete
- `app/components/TodoItem.test.tsx` — Unit tests (14 tests)
- `lib/utils.ts` — `formatDate()` utility for human-readable dates

## Technical Notes

- Uses `useState` for `isEditing` and `editTitle` local state
- Edit input gets `autoFocus` when entering edit mode
- Title trim comparison prevents unnecessary API calls when text unchanged
- The checkbox in edit mode is `disabled` to prevent toggling mid-edit

## Next Steps

Proceed to Story 3.6 for the TodoForm component.

---

## Dev Agent Record

**Agent:** Claude Code (Opus 4.6)
**Commit:** `26ce20c`
**Verification:** All acceptance criteria verified via automated tests and manual review
**Reconciliation:** Post-refactor — refactored from prop callbacks (onUpdate/onDelete) to React Context (useTodos hook). Emoji buttons replaced with text labels. onKeyPress changed to onKeyDown.
**Token refactor:** 2026-04-22 — All action buttons use semantic tokens (bg-action-edit/delete/save/cancel with -dark variants), card uses bg-surface/border-border, text uses text-text/text-text-muted, title hover uses bg-primary-light
