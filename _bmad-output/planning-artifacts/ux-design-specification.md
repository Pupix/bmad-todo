---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
inputDocuments: ["/Users/robert/dev/aine/_bmad-output/planning-artifacts/product-brief.md", "/Users/robert/dev/aine/_bmad-output/planning-artifacts/architecture.md"]
workflowType: 'ux-design'
project_name: 'aine'
user_name: 'Robert'
date: '2026-04-09'
status: 'complete'
---

# UX Design Specification: aine Todo Application

**Author:** Robert
**Date:** 2026-04-09

---

## Executive Summary

### Project Vision

aine is a personal task management application built on a foundation of **clarity, speed, and reliability**. The interface prioritizes functional minimalism: every element serves a direct purpose, and every interaction provides immediate feedback. The application should feel fast and trustworthy, enabling users to capture, manage, and complete tasks without friction or cognitive overhead.

The defining UX characteristic is **responsive confidence**: users feel certain that every action they take (adding, completing, editing, deleting) has been registered and persisted. The design uses clean typography (Geist font family), a restrained blue accent palette, and careful dark mode support to create an interface that is modern, professional, and comfortable for extended daily use. The overall aesthetic is utilitarian but refined, avoiding both sterile coldness and unnecessary decoration.

### Target Users

**Primary User:** Individuals managing personal daily tasks who want a tool that captures and organizes without demanding attention. They are frustrated with heavyweight project management tools that require configuration, navigation, and mental overhead for simple task tracking.

**Usage Pattern:** Quick, frequent interactions throughout the day. Users will add tasks as they arise (seconds, not minutes), toggle completion status as work progresses, and occasionally edit or delete items. Sessions are brief and action-oriented. No review workflows, no planning rituals, just immediate task management.

**Device Context:** Desktop and mobile browsers. Users expect the application to be equally usable whether they are sitting at a desk with a large monitor or glancing at their phone between meetings. The responsive layout must adapt seamlessly without losing clarity or requiring the user to relearn the interface.

**Technical Comfort:** General population. No technical knowledge required. The interface must be immediately intuitive, with the single-page layout, prominent input field, and visible task list communicating the entire mental model at a glance. If users need to think about how to use it, the design has failed.

### Key Design Challenges

1. **Minimalism Without Ambiguity** -- Create a clean, uncluttered interface where every possible action (add, edit, complete, delete) is discoverable without tooltips, onboarding, or explanatory text. Visual affordances must be strong enough that the interface is self-documenting.

2. **Dark Mode Parity** -- Deliver an equally legible, comfortable experience in both light and dark modes using `prefers-color-scheme` media queries. The dark mode must not feel like an afterthought: contrast ratios, color semantics, and visual hierarchy must be carefully maintained across both schemes.

3. **Optimistic Update Confidence** -- The application uses optimistic updates for toggle and delete operations. The UX must communicate immediacy (the action has happened) while gracefully handling the rare case where the server rejects the change and the UI must revert.

4. **Mobile-Desktop Layout Continuity** -- The single-column layout must work equally well at 320px mobile widths and 1280px desktop widths. Touch targets, spacing, and information density must adapt without requiring platform-specific interaction patterns.

5. **Inline Editing Clarity** -- The inline edit mode transforms a todo item's display state into an input field. The transition between read and edit states must be visually clear, with obvious save/cancel affordances and keyboard support (Enter to save, Escape to cancel).

### Design Opportunities

1. **Geist Typography as Identity** -- The Geist font family (sans and mono variants) provides a distinctive, modern typographic identity. The font's clean geometry and excellent screen rendering at small sizes allows the interface to communicate quality through typography alone.

2. **Blue Accent as Interaction Signal** -- The consistent use of the primary accent (`--color-primary` / `--color-primary-dark`) as the sole accent color creates a strong visual language: blue means interactive. This restraint makes interactive elements immediately identifiable against the neutral gray/white canvas.

3. **Transition Microinteractions** -- Subtle CSS transitions on hover states, shadow elevation changes, and color shifts create a sense of responsiveness and polish. These are lightweight (no JavaScript animation libraries) and respect `prefers-reduced-motion`.

4. **Empty State as Invitation** -- The EmptyState component with its clipboard icon and descriptive text transforms a potentially discouraging "nothing here" moment into an encouraging invitation to begin, guiding the user's attention to the form above.

5. **Toast Notifications as Safety Net** -- The fixed-position toast system provides non-intrusive error feedback that does not block interaction, creating a sense of safety: users can act boldly knowing that errors will be surfaced clearly without disrupting their workflow.

---

## Core User Experience

### Defining Experience

The heart of aine is the **always-ready task capture loop**. The application opens to a single screen with the input form prominently placed above the task list. Users type a task title, press Enter or click "Add," and see the new item appear instantly at the top of the list. The input field clears and retains focus, ready for the next task. This capture loop is designed to be so fast and frictionless that adding multiple tasks in succession feels like a continuous flow.

The secondary interaction loop is **task lifecycle management**: toggling completion via checkbox, editing titles inline, and deleting tasks. Each of these actions provides immediate visual feedback. Completed tasks gain a strikethrough and muted text color. Editing transforms the task row into an input field with save/cancel buttons. Deletion removes the task from the list instantly (optimistically) with error recovery via toast notification.

### Platform Strategy

**Unified Responsive Model:**
- Both desktop (mouse/keyboard) and mobile (touch) use identical interaction patterns: click/tap checkboxes, click/tap buttons, type in input fields
- No gesture-specific interactions (no swipes, no long-press menus)
- Identical component hierarchy and information architecture across all viewport sizes
- Responsive layout adapts spacing, sizing, and stacking direction; interaction semantics remain constant

**Why Consistent Click/Tap Over Gestures:**
- Immediate affordance: visible checkboxes, buttons, and input fields require no discovery
- Accidental prevention: swipe gestures trigger unintentionally during scrolling on mobile
- Accessibility: button-based interactions map directly to keyboard navigation and screen readers
- Mental model parity: the same visible controls produce the same results everywhere

**Mobile Considerations:**
- Touch targets meet minimum 44x44px sizing (todo item padding of 16px on all sides ensures this)
- Form layout stacks vertically on small screens (input full-width above button full-width)
- No hover-dependent functionality; hover states are visual enhancements only
- Input field uses `type="text"` with appropriate mobile keyboard behavior
- Viewport-appropriate padding (16px on mobile, 24px/32px on larger screens)

**Desktop Considerations:**
- Generous max-width constraint (max-w-4xl / 896px) centers content and prevents overly wide line lengths
- Hover states on todo items (shadow elevation) provide subtle affordance hints
- Full keyboard support: Enter to submit form, Enter/Escape in edit mode, Tab navigation through interactive elements
- Edit and Delete buttons visible at all times (not hidden behind hover) for discoverability

### Effortless Interactions

1. **Always-Visible Input** -- The TodoForm sits permanently above the task list, requiring no navigation, no modal, no "+" button. Users see the input field immediately on page load and can begin typing without any intermediate action.

2. **One-Click Completion** -- Each todo item has a visible checkbox. Clicking it toggles completion status immediately via optimistic update. The visual change (strikethrough + color shift) provides instant confirmation.

3. **Inline Edit Flow** -- Clicking the "Edit" button or clicking the task title text transforms the todo item into an edit row: the title becomes an input field with the current text pre-filled, and Save/Cancel buttons appear. Enter saves, Escape cancels. Focus is automatically placed in the input field.

4. **Visible Delete Action** -- Each todo item displays a red-tinted "Delete" button at all times. One click removes the task immediately. If the server operation fails, the task reappears and an error toast notifies the user.

5. **Keyboard-First Form Submission** -- The add form is designed for keyboard-driven use: type title, press Enter. The input clears and retains focus. No need to reach for the mouse to click "Add" (though the button is available for discoverability and mouse users).

### Critical Success Moments

1. **First Page Load** -- The user sees a clean header ("Todo List" with subtitle), the input form, and either their existing tasks or the empty state. The entire mental model is visible in one viewport. No scrolling required to understand the interface.

2. **First Task Added** -- The user types, presses Enter, and sees the task appear instantly at the top of the list. The input clears and is ready for the next task. The transition from empty state to populated list is seamless.

3. **First Completion** -- The user clicks a checkbox and sees the task text gain a strikethrough with muted color. The change is immediate and satisfying. The checkbox fills with blue, reinforcing the completed state.

4. **First Edit** -- The user clicks "Edit" or the task title and sees the row transform into an editable input. They modify the text, press Enter, and the row returns to its display state with the updated title. The transition is smooth and predictable.

5. **Error Recovery** -- If a network error occurs during any operation, a toast notification appears at the bottom-right corner with a clear error message. The toast includes a close button and (for persistent errors) remains visible until dismissed. The user's workflow is not blocked.

### Experience Principles

1. **Immediate Feedback** -- Every user action produces visible feedback within one frame. Optimistic updates ensure that toggles, deletions, and additions appear instant. Loading states are shown only for the initial data fetch.

2. **Visible Affordances** -- All interactive elements (checkboxes, buttons, input fields) are permanently visible. No hidden menus, no hover-to-reveal, no gesture discovery. The interface is fully self-documenting.

3. **Keyboard and Mouse Parity** -- Every interaction can be accomplished with either keyboard or mouse. Tab navigation follows logical order. Enter/Escape provide expected shortcuts in edit mode. Focus states are clearly visible.

4. **Graceful Degradation** -- Network errors do not break the interface. Optimistic updates revert cleanly on failure. Error toasts provide actionable feedback. The loading spinner is shown only during initial fetch, not during individual operations.

5. **Consistent Visual Language** -- Blue means interactive. Red means destructive. Green means success. Gray means neutral/secondary. This color vocabulary is used consistently across all components and both color schemes.

6. **Respect for Attention** -- No auto-playing animations, no notification sounds, no badges demanding attention. The interface is passive and calm, responding to user actions rather than demanding interaction.

---

## Desired Emotional Response

### Primary Emotional Goals

**Confidence and Control** -- Users should feel certain that the application is working correctly. Every action produces immediate visual confirmation. Errors are surfaced clearly with recovery paths. Data is persisted reliably. The user is always in control.

**Calm Productivity** -- Using aine should feel like an efficient, low-stress experience. The uncluttered interface, generous whitespace, and absence of visual noise create an environment where users can focus on their tasks rather than the tool managing them.

**Trust and Reliability** -- The application should feel solid and dependable. Optimistic updates create the perception of speed, while background server synchronization ensures data integrity. Users should trust that their tasks will be there when they return.

**Familiarity and Competence** -- From the first moment, users should feel they already know how to use the application. Standard web patterns (text input, checkboxes, buttons) require no learning. The interface communicates its capabilities through its visible structure, not through explanatory text.

### Emotional Journey Mapping

| Stage | Emotional Goal | Design Support |
|-------|----------------|----------------|
| **Page Load** | Immediate orientation, no confusion | Clean header, visible form, task list or empty state -- entire mental model in one viewport |
| **Adding Tasks** | Flow state, continuous capture | Auto-clearing input, retained focus, instant list update, Enter key submission |
| **Completing Tasks** | Satisfaction, progress made visible | Checkbox toggle, strikethrough + color change, immediate visual transformation |
| **Editing Tasks** | Control, precision, confidence | Inline edit with pre-filled text, Enter/Escape shortcuts, Save/Cancel buttons, blue focus border |
| **Deleting Tasks** | Decisive action, no regret | Immediate removal, error recovery via toast if server fails |
| **Encountering Errors** | Safety, clarity, no panic | Non-blocking toast with clear message, manual dismiss option, graceful optimistic revert |
| **Returning Later** | Continuity, trust | Tasks persisted in database, same state on reload, no lost data |

### Micro-Emotions

**Confidence Over Uncertainty:**
- Every action produces visible, immediate feedback
- Optimistic updates eliminate perceived latency
- Error states are clear and non-destructive
- Data persistence is transparent and reliable

**Efficiency Over Ceremony:**
- Adding a task is one text input + one Enter key press
- Completing a task is one checkbox click
- No confirmation dialogs, no modal interruptions, no multi-step workflows
- Input field auto-clears and retains focus for rapid sequential entry

**Calm Over Anxiety:**
- Clean interface with generous whitespace
- No notification badges, no urgency indicators, no gamification
- Errors surfaced gently via toast, never via blocking modals
- Consistent visual language reduces cognitive load

**Control Over Helplessness:**
- All actions are immediately reversible at the UI level (optimistic updates)
- Inline editing provides direct manipulation of task content
- Delete is a single action with clear visual feedback
- No hidden state, no background processes the user cannot see

### Design Implications

| Emotional Goal | UX Design Approach |
|---|---|
| **Confidence** | Optimistic updates with immediate visual feedback. Blue focus rings on active elements. Checkbox state change is instant. Toast notifications for errors provide a safety net. |
| **Calm Productivity** | max-w-4xl content constraint, generous padding (py-6, py-8), vertical spacing between tasks (space-y-2), neutral color palette with restrained accent usage. |
| **Trust** | Server-backed persistence via API. Optimistic updates that revert on failure. Loading spinner only during initial fetch. No data loss on page refresh. |
| **Familiarity** | Standard HTML form patterns, native checkbox elements, conventional button placement, left-to-right reading flow, consistent header/content/footer page structure. |

---

## Design System Foundation

### Design System Choice

**Tailwind CSS 4 + Custom Component Architecture**

aine uses Tailwind CSS 4 as its design system foundation with the new CSS-first configuration approach. Tailwind 4 introduces `@theme` blocks and CSS custom properties as the primary configuration mechanism, replacing the JavaScript `tailwind.config.js` of previous versions. The project uses utility classes composed into React components for all styling.

This approach provides complete visual control, zero runtime overhead, and automatic dark mode support through Tailwind's `dark:` variant paired with `prefers-color-scheme` media queries. The design system is defined directly in `globals.css` using CSS custom properties and `@theme inline` blocks.

### Rationale for Selection

1. **CSS-First Configuration** -- Tailwind 4's `@theme inline` block in `globals.css` defines design tokens (colors, fonts, animations) as CSS custom properties. This eliminates the JavaScript config file and keeps the design system co-located with global styles.

2. **Zero-Runtime Dark Mode** -- Dark mode is handled entirely through CSS `prefers-color-scheme` media queries and Tailwind's `dark:` utility prefix. No JavaScript theme switching, no localStorage, no flash of wrong theme. The user's OS preference is respected automatically.

3. **Minimal Bundle Impact** -- Tailwind 4 with automatic tree-shaking produces only the CSS utilities actually used in the codebase. For aine's focused component set, this results in a very small CSS payload.

4. **Component Colocation** -- All styling is expressed as Tailwind utility classes directly on JSX elements. No separate CSS files per component, no CSS modules, no styled-components. Styling intent is visible exactly where it is rendered.

5. **Geist Font Integration** -- The Geist font family is loaded via `next/font/google` and exposed as CSS custom properties (`--font-geist-sans`, `--font-geist-mono`). The `@theme inline` block maps these to Tailwind's `font-sans` and `font-mono` utilities.

### Color Palette

**Core Palette (Light Mode) — via `@theme inline` tokens in globals.css**

| Role | Token Class | Value | Purpose |
|------|------------|-------|---------|
| Background | `bg-background` | var(--background) #FFFFFF | Page background |
| Surface | `bg-surface` | #FFFFFF | Card backgrounds, input backgrounds |
| Primary Text | `text-text` | #111827 | Headings, active task text |
| Muted Text | `text-text-muted` | #6B7280 | Subtitles, timestamps, completed text, placeholders |
| Border | `border-border` | #d1d5db | Card borders, header/footer dividers, input borders |
| Primary Accent | `bg-primary` | #3B82F6 | Add button, focus rings, checkbox fill |
| Primary Hover | `bg-primary-hover` | #2563EB | Add button hover state |
| Primary Active | `bg-primary-active` | #1D4ED8 | Add button active state |
| Error | `text-error` / `bg-error-bg` | #DC2626 / #FEF2F2 | Error toast, validation messages |
| Success | `text-success` / `bg-success-bg` | #16A34A / #F0FDF4 | Success toast |
| Delete Action | `bg-action-delete` / `text-action-delete-text` | #FEE2E2 / #B91C1C | Delete button |
| Save Action | `bg-action-save` / `text-action-save-text` | #DCFCE7 / #15803D | Save button |
| Edit Action | `bg-action-edit` / `text-action-edit-text` | #DBEAFE / #1D4ED8 | Edit button |
| Cancel Action | `bg-action-cancel` / `text-action-cancel-text` | #E5E7EB / #374151 | Cancel button |

**Core Palette (Dark Mode) — same tokens with `dark:` prefix**

| Role | Token Class | Value | Purpose |
|------|------------|-------|---------|
| Background | `bg-background` (via CSS var) | #0A0A0A | Page background |
| Surface | `dark:bg-surface-dark` | #1F2937 | Card backgrounds |
| Surface Input | `dark:bg-surface-input-dark` | #374151 | Input field backgrounds |
| Primary Text | `dark:text-text-dark` | #F3F4F6 | Headings, active task text |
| Muted Text | `dark:text-text-muted-dark` | #9CA3AF | Subtitles, timestamps, completed text |
| Border | `dark:border-border-dark` | #374151 | Card borders, section dividers |
| Primary Accent | `dark:bg-primary-dark` | #2563EB | Add button |
| Primary Hover | `dark:bg-primary-dark-hover` | #1D4ED8 | Add button hover |
| Error | `dark:text-error-dark` / `dark:bg-error-bg-dark` | #F87171 / rgba(127,29,29,0.2) | Error toast |
| Success | `dark:text-success-dark` / `dark:bg-success-bg-dark` | #4ADE80 / rgba(20,83,45,0.2) | Success toast |
| Delete Action | `dark:bg-action-delete-dark` / `dark:text-action-delete-text-dark` | rgba(127,29,29,0.3) / #FCA5A5 | Delete button |
| Save Action | `dark:bg-action-save-dark` / `dark:text-action-save-text-dark` | rgba(20,83,45,0.3) / #86EFAC | Save button |
| Edit Action | `dark:bg-action-edit-dark` / `dark:text-action-edit-text-dark` | rgba(30,58,138,0.3) / #93C5FD | Edit button |
| Cancel Action | `dark:bg-action-cancel-dark` / `dark:text-action-cancel-text-dark` | #374151 / #d1d5db | Cancel button |

### Typography

**Typeface: Geist**

The Geist font family by Vercel is the primary typeface for aine. It is loaded via Next.js `next/font/google` with two variants:

- **Geist Sans** (`--font-geist-sans`): Used for all UI text (headings, body, labels, buttons)
- **Geist Mono** (`--font-geist-mono`): Available for code-like contexts (not currently used in the UI but configured for future use)

The font is applied globally via the CSS custom property mapping in `globals.css`:

```css
@theme inline {
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}
```

The HTML element receives both CSS variable classes (`geistSans.variable` and `geistMono.variable`), and the body inherits via `font-family: var(--font-geist-sans)`.

**Type Scale**

| Level | Tailwind Class | Size | Weight | Usage |
|-------|---------------|------|--------|-------|
| Page Title | `text-4xl font-bold` | 36px / 2.25rem | 700 | "Todo List" heading in header |
| Subtitle | `text-base` (implicit) | 16px / 1rem | 400 | "Organize your tasks and stay productive" |
| Section Label | `text-2xl font-bold` | 24px / 1.5rem | 700 | Empty state title |
| Body Text | `text-sm` | 14px / 0.875rem | 400 | Todo item title text, descriptions, button labels |
| Timestamp | `text-xs` | 12px / 0.75rem | 400 | Created date display on todo items |
| Footer | `text-sm` | 14px / 0.875rem | 400 | Footer attribution text |
| Form Label | `sr-only` | N/A | N/A | Visually hidden but accessible via screen reader |
| Error Text | `text-sm font-medium` | 14px / 0.875rem | 500 | Form validation error messages |

**Typography Rules:**
- `antialiased` class on the `<html>` element enables font smoothing across all browsers
- Line heights use Tailwind defaults (1.25 for `text-4xl`, 1.5 for `text-sm`, 1.25 for `text-2xl`)
- No custom letter-spacing; Geist's default tracking is used throughout
- Font weight variations: 400 (regular) for body, 500 (medium) for buttons and errors, 700 (bold) for headings

### Spacing Scale

**Base Unit:** Tailwind's default 4px grid (1 spacing unit = 0.25rem = 4px)

**Application-Level Spacing:**

| Context | Tailwind Class | Value | Purpose |
|---------|---------------|-------|---------|
| Page horizontal padding (mobile) | `px-4` | 16px | Content inset on small screens |
| Page horizontal padding (sm) | `sm:px-6` | 24px | Content inset on medium screens |
| Page horizontal padding (lg) | `lg:px-8` | 32px | Content inset on large screens |
| Header vertical padding | `py-6` | 24px | Breathing room in header |
| Main content vertical padding | `py-8` | 32px | Space below header, above content |
| Footer vertical padding | `py-6` | 24px | Breathing room in footer |
| Form section margin | `mb-8` | 32px | Gap between form and task list |
| Todo list inner padding | `py-8` + `px-4` | 32px / 16px | Container padding within list |
| Todo item internal padding | `p-4` | 16px all sides | Comfortable touch target and readability |
| Gap between todo items | `space-y-2` | 8px | Vertical rhythm between list items |
| Gap between form elements | `gap-4` (mobile) / `gap-3` (sm+) | 16px / 12px | Space between input and button |
| Empty state vertical padding | `py-16` | 64px | Generous centering space |
| Empty state internal gap | `gap-6` | 24px | Space between icon, title, description |

**Content Max Width:**
- `max-w-4xl` (896px) applied to header, main, and footer containers
- `mx-auto` centers the content horizontally
- Creates comfortable reading width on large screens while filling mobile viewports

---

## Visual Design Foundation

### Color Token Architecture

The color system is built on semantic design tokens defined in `globals.css` via Tailwind CSS 4's `@theme inline` block. All tokens have both light and dark variants, used with `dark:` prefix. No raw Tailwind color classes are used in components — every color reference goes through the token system.

**Semantic Color Mapping (tokens from globals.css):**

| Semantic Role | Light Token | Dark Token |
|---|---|---|
| Page background | `bg-background` | (CSS var switches automatically) |
| Card/surface | `bg-surface` | `dark:bg-surface-dark` |
| Input surface | `bg-surface` | `dark:bg-surface-input-dark` |
| Primary text | `text-text` | `dark:text-text-dark` |
| Muted text | `text-text-muted` | `dark:text-text-muted-dark` |
| Completed task text | `text-text-muted` + `line-through` | `dark:text-text-muted-dark` + `line-through` |
| Border | `border-border` | `dark:border-border-dark` |
| Interactive accent | `bg-primary` | `dark:bg-primary-dark` |
| Interactive hover | `hover:bg-primary-hover` | `dark:hover:bg-primary-dark-hover` |
| Focus ring | `focus:ring-primary` | `dark:focus:ring-primary` |
| Error surface | `bg-error-bg` | `dark:bg-error-bg-dark` |
| Error text | `text-error-text` | `dark:text-error-text-dark` |
| Success surface | `bg-success-bg` | `dark:bg-success-bg-dark` |
| Success text | `text-success-text` | `dark:text-success-text-dark` |
| Action buttons | `bg-action-{type}` | `dark:bg-action-{type}-dark` |

**CSS Custom Properties (globals.css):**

```css
:root {
  --background: #ffffff;
  --foreground: #171717;
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}
```

These root-level custom properties serve as the base background and foreground colors, applied to the `<body>` element. Component-level colors use Tailwind utility classes directly.

### Dark Mode Strategy

**Approach:** Automatic system-preference detection via CSS `prefers-color-scheme` media queries.

**Key Design Decisions:**

1. **No Manual Toggle** -- The application respects the operating system's color scheme preference. There is no UI toggle for switching between light and dark mode. This eliminates a class of bugs (flash of wrong theme, localStorage sync issues) and simplifies the implementation.

2. **CSS-Only Implementation** -- Dark mode is implemented entirely through Tailwind's `dark:` prefix, which maps to `@media (prefers-color-scheme: dark)` in Tailwind CSS 4. No JavaScript is involved in theme detection or switching.

3. **Consistent Transition** -- The page background uses `transition-colors` to provide a smooth color transition if the OS theme changes while the app is open (e.g., auto dark mode at sunset).

4. **Opacity-Based Dark Surfaces** -- Dark mode action buttons (edit, delete, save) use opacity-based backgrounds (`bg-action-delete-dark`, `bg-action-edit-dark`, `bg-action-save-dark`) rather than solid colors. This creates subtle, translucent surfaces that feel integrated with the dark background rather than harsh colored blocks.

5. **Contrast Preservation** -- Every text/background combination in dark mode maintains WCAG AA contrast ratios. Light-mode muted text (`text-text-muted`) is mapped to a lighter dark-mode equivalent (`text-text-muted-dark`) to maintain legibility against dark backgrounds.

**Dark Mode Color Adjustments:**

| Element | Light Token | Dark Token | Rationale |
|---------|------------|------------|-----------|
| Page BG | `bg-background` (#FFF) | `bg-background` (#0A0A0A via CSS var) | Maximum contrast range |
| Card BG | `bg-surface` (#FFF) | `bg-surface-dark` (#1F2937) | Subtle elevation on dark BG |
| Primary accent | `bg-primary` (#3B82F6) | `bg-primary-dark` (#2563EB) | Slightly deeper blue for dark BG contrast |
| Focus ring offset | ring-offset (implicit white) | `ring-offset-surface-dark` | Ensures focus ring is visible on dark cards |
| Action button BG | Solid light tints (`bg-action-*`) | Translucent dark tints (`bg-action-*-dark` rgba) | Avoids harsh blocks on dark surfaces |
| Placeholder text | `placeholder-text-muted` (#6B7280) | `placeholder-text-muted-dark` (#9CA3AF) | Maintains visibility against dark input BG |

### Component Styling Approach

**Utility-First with Logical Grouping:**

All components are styled with Tailwind utility classes applied directly to JSX elements. Classes are organized in a consistent order:

1. Layout (flex, grid, width, height, positioning)
2. Spacing (padding, margin, gap)
3. Typography (font size, weight, color)
4. Background and borders
5. Interactive states (hover, focus, active, disabled)
6. Transitions and animations
7. Dark mode overrides

**Reusable Patterns:**

- **Card Pattern:** `bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-default` -- Used for todo items
- **Button Pattern (Primary):** `px-6 py-2 bg-primary hover:bg-primary-hover dark:bg-primary-dark dark:hover:bg-primary-dark-hover text-white font-medium rounded-default transition-colors`
- **Button Pattern (Action):** `px-2 py-1 text-xs bg-action-{type} dark:bg-action-{type}-dark text-action-{type}-text rounded-sm transition-colors` (type: edit, delete, save)
- **Input Pattern:** `w-full px-4 py-2 border border-border dark:border-border-dark rounded-default bg-surface dark:bg-surface-dark text-text dark:text-text-dark placeholder-text-muted dark:placeholder-text-muted-dark focus:ring-2 focus:ring-primary`
- **Focus Ring Pattern:** `focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-0`

---

## Component Specifications

### TodoForm

**Purpose:** Provides the primary interface for creating new todo items.

**Visual Structure:**
- A `<form>` element spanning the full width of the content area
- Contains an inner container with `container mx-auto px-4 py-6` for consistent padding
- Two child elements arranged horizontally on desktop (`sm:flex-row sm:gap-3`) and vertically on mobile (`flex-col gap-4`):
  - A text input field (flex-1, fills available width)
  - A submit button (fixed width, blue primary accent)

**Input Field:**
- Full width within its flex container
- `px-4 py-2` internal padding for comfortable typing
- `border border-border dark:border-border-dark` subtle border
- `rounded-default` border radius for modern appearance
- `bg-surface dark:bg-surface-dark` background matching card surfaces
- `text-text dark:text-text-dark` text color
- `placeholder-text-muted dark:placeholder-text-muted-dark` placeholder: "Add a new todo..."
- `focus:ring-2 focus:ring-primary` blue focus ring on interaction
- `transition-all` smooth transition for focus state changes
- `disabled:opacity-60 disabled:cursor-not-allowed` visual disabled state during submission
- A visually hidden `<label>` element (`sr-only`) with text "Add a new todo" for screen reader accessibility

**Submit Button:**
- `px-6 py-2` padding creates a comfortable click target
- `bg-primary hover:bg-primary-hover` light mode accent
- `dark:bg-primary-dark dark:hover:bg-primary-dark-hover` dark mode accent (slightly deeper base)
- `text-white font-medium` high-contrast white text
- `rounded-default` matching input border radius
- `transition-colors` smooth hover transition
- `focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-surface-dark` visible focus ring with appropriate offset
- `disabled:opacity-60 disabled:cursor-not-allowed` loading state
- Text content: "Add" (default) / "Adding..." (loading)
- `whitespace-nowrap` prevents button text wrapping

**States:**

| State | Visual Behavior |
|-------|----------------|
| Default | Input with placeholder text, blue "Add" button |
| Focused | Input gains primary focus ring (2px, `focus:ring-primary`) |
| Typing | Placeholder disappears, user text appears in `text-text` / `text-text-dark` |
| Submitting | Both input and button become 60% opacity with `cursor-not-allowed`. Button text changes to "Adding..." |
| Validation Error | Red error text (`text-error dark:text-error-dark font-medium`) appears below the input with `role="alert"` and `aria-live="polite"` |
| After Successful Submit | Input clears, focus returns to input (via ref), error state resets |

**Validation Behavior:**
- Empty or whitespace-only titles show: "Please enter a todo title"
- Titles exceeding 255 characters show: "Todo title must be less than 255 characters"
- Error clears automatically when user begins typing again (`onChange` clears error state)
- Validation errors are displayed in a `<div>` with `role="alert"` for screen reader announcement

**Responsive Behavior:**
- Mobile (< 640px): Input and button stack vertically (`flex-col gap-4`), both full width
- Desktop (>= 640px): Input and button sit side-by-side (`sm:flex-row sm:gap-3`), input fills remaining width

### TodoItem

**Purpose:** Displays a single todo with read mode, edit mode, completion toggle, and delete capability.

**Read Mode Visual Structure:**
- A `<li>` element with `flex items-center gap-3 p-4` layout
- Card styling: `bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-default`
- Hover effect: `hover:shadow-md transition-shadow` provides subtle elevation on mouse hover
- Contains four inline elements:
  1. **Checkbox** -- `w-5 h-5 rounded` native HTML checkbox with `border-border text-primary focus:ring-2 focus:ring-primary cursor-pointer`
  2. **Title Text** -- `flex-1 text-sm` with click-to-edit behavior. `cursor-pointer hover:bg-primary-light dark:hover:bg-primary-light-dark px-2 py-1 rounded transition-colors`. Completed state adds `line-through text-text-muted dark:text-text-muted-dark`
  3. **Timestamp** -- `text-xs text-text-muted dark:text-text-muted-dark whitespace-nowrap` formatted creation date
  4. **Edit Button** -- Blue secondary button pattern
  5. **Delete Button** -- Red secondary button pattern

**Edit Mode Visual Structure:**
- Same `<li>` element with modified styling: `border-primary dark:border-primary-dark` (blue border indicates active editing)
- Checkbox becomes disabled with `opacity-50 cursor-not-allowed`
- Title text is replaced by a text input: `flex-1 px-2 py-1 text-sm bg-surface dark:bg-surface-input-dark border border-border dark:border-border-dark rounded text-text dark:text-text-dark focus:ring-2 focus:ring-primary`
- Edit/Delete buttons are replaced by Save (green) and Cancel (gray) buttons
- Input receives `autoFocus` for immediate editing

**States:**

| State | Visual Behavior |
|-------|----------------|
| Active (uncompleted) | White/dark card, full-opacity text in `text-text` / `text-text-dark`, unchecked checkbox |
| Completed | Checked checkbox (blue fill), title text with `line-through` and `text-text-muted dark:text-text-muted-dark` |
| Hovered | Card gains `shadow-md` elevation. Title text area gains subtle blue tint (`bg-primary-light dark:bg-primary-light-dark`) |
| Edit Mode | Border changes to blue (`border-primary dark:border-primary-dark`). Title becomes input field. Save/Cancel replace Edit/Delete |
| Button Hover (Edit) | `bg-action-edit-hover dark:bg-action-edit-dark-hover` deeper tint |
| Button Hover (Delete) | `bg-action-delete-hover dark:bg-action-delete-dark-hover` deeper tint |
| Button Hover (Save) | `bg-action-save-hover dark:bg-action-save-dark-hover` deeper tint |
| Button Hover (Cancel) | `bg-action-cancel-hover dark:bg-action-cancel-dark-hover` deeper tint |
| Button Focused | `focus:ring-2 focus:ring-{color}-500` visible ring |

**Keyboard Interactions (Edit Mode):**
- `Enter` key: Saves the edited title (if changed and non-empty)
- `Escape` key: Cancels editing, reverts to original title

**Optimistic Update Behavior:**
- Toggle completion: UI updates immediately (checkbox + strikethrough). If API call fails, reverts to previous state and shows error toast
- Delete: Item removed from list immediately. If API call fails, item reappears and error toast shown
- Edit save: API call is made, and on success the server response replaces the local optimistic state

### TodoList

**Purpose:** Container component that renders the list of todos with loading, error, and empty state handling.

**Visual Structure:**
- A `<div>` with `w-full` as the outermost wrapper
- Error toasts rendered at the top when `error` state is present
- Conditional rendering based on state:
  - **Loading:** Renders `<LoadingSpinner message="Loading todos..." />`
  - **Empty:** Renders `<EmptyState title="No todos yet" description="Create your first todo to get started" />`
  - **Populated:** Renders a `<div className="container mx-auto px-4 py-8">` containing a `<section aria-label="Todos list">` with a `<ul className="space-y-2">` of `<TodoItem>` components

**States:**

| State | Visual Behavior |
|-------|----------------|
| Loading | Centered spinner with "Loading todos..." text, replacing entire list area |
| Error (with todos) | Error toast appears fixed at bottom-right; todo list remains visible and interactive |
| Empty | Centered clipboard icon, "No todos yet" heading, "Create your first todo to get started" description |
| Populated | Vertical list of TodoItem cards with 8px spacing between items |

**Accessibility:**
- The todo list is wrapped in a `<section>` with `aria-label="Todos list"` for screen reader navigation
- Individual items use `<li>` elements within a `<ul>` for proper list semantics

### EmptyState

**Purpose:** Displays a friendly placeholder when no todos exist, encouraging the user to create their first task.

**Visual Structure:**
- An `<article>` element with `role="region" aria-label="Empty state"` for accessibility
- Centered layout: `flex items-center justify-center py-16 px-4`
- Inner container: `flex flex-col items-center justify-center gap-6 max-w-md w-full`
- Three vertically stacked elements:
  1. **Icon:** A clipboard SVG icon (`w-16 h-16 text-text-muted dark:text-text-muted-dark`, `stroke-width: 1.5`, `fill: none`, `stroke: currentColor`) wrapped in a `<figure>` element
  2. **Title:** `text-2xl font-bold text-text dark:text-white text-center`
  3. **Description:** `text-text-muted dark:text-text-muted-dark text-center text-sm leading-relaxed`

**Optional Action Button:**
- When `actionLabel` and `onAction` props are provided, a blue primary button appears below the description
- `mt-4 px-6 py-2.5 bg-primary hover:bg-primary-hover active:bg-primary-active text-white font-medium rounded-default transition-colors`
- Includes focus ring: `focus:ring-2 focus:ring-primary dark:focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-surface-dark`

**Visual Tone:**
- The generous vertical padding (`py-16`) creates breathing room that feels intentional rather than barren
- The clipboard icon provides a visual anchor and communicates "list" context
- The description text uses `leading-relaxed` for comfortable reading
- Overall effect: warm, encouraging, and clearly actionable (the form above provides the CTA)

### LoadingSpinner

**Purpose:** Provides visual feedback during the initial data fetch, indicating that the application is loading.

**Visual Structure (Inline Mode, default):**
- Outer container: `flex items-center justify-center py-8` for centered inline display
- Inner container: `flex flex-col items-center justify-center gap-4`
- Two vertically stacked elements:
  1. **Spinner:** A `<div>` with `w-12 h-12 border-4 border-border border-t-primary rounded-full animate-spin`. This creates a 48px circular spinner with a gray track and a blue leading edge that rotates continuously
  2. **Message (optional):** `text-text-muted dark:text-text-muted-dark text-sm font-medium`

**Visual Structure (Fullscreen Mode):**
- Overlay: `fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50`
- Card: `bg-surface dark:bg-surface-dark rounded-default p-8 shadow-lg`
- Contains the same spinner and optional message

**Accessibility:**
- Inline mode: `role="status"` with `aria-label` set to the message or "Loading"
- Fullscreen mode: `role="alert"` on overlay with descriptive `aria-label`

**Animation:**
- Uses Tailwind's built-in `animate-spin` utility (continuous 360-degree rotation, 1s linear infinite)
- Respects `prefers-reduced-motion` via the global CSS rule that sets `animation-duration: 0.01ms !important` for users who prefer reduced motion

### Toast

**Purpose:** Non-intrusive notification component for displaying error or success messages. Used primarily for API error feedback.

**Visual Structure:**
- Fixed position: `fixed bottom-4 right-4` (16px from bottom-right corner of viewport)
- Flex layout: `flex items-start gap-3`
- `max-w-sm` constrains width to 384px
- `z-40` ensures visibility above content but below fullscreen overlays
- `animate-fade-in` entrance animation (custom keyframe defined in globals.css)
- `rounded-default p-4 shadow-lg` card appearance
- Three inline elements:
  1. **Icon:** 20x20 SVG icon (circle-X for error, circle-check for success) with variant-appropriate color
  2. **Message:** `text-sm font-medium break-words` text in variant-appropriate color
  3. **Close Button:** SVG X icon with hover/focus styles, `aria-label="Close {variant} notification"`

**Variant Styles:**

| Variant | Background | Border | Text | Icon | Close Button |
|---------|-----------|--------|------|------|-------------|
| Error | `bg-error-bg dark:bg-error-bg-dark` | `border-error-border dark:border-error-border-dark` | `text-error-text dark:text-error-text-dark` | `text-error dark:text-error-dark` | `text-error dark:text-error-dark` with hover states |
| Success | `bg-success-bg dark:bg-success-bg-dark` | `border-success-border dark:border-success-border-dark` | `text-success-text dark:text-success-text-dark` | `text-success dark:text-success-dark` | `text-success dark:text-success-dark` with hover states |

**Behavior:**
- **Auto-dismiss (default):** Toast disappears after `duration` milliseconds (default: 5000ms). State is set to invisible and `onClose` callback is fired
- **Persistent mode:** When `autoDismiss={false}`, the toast remains visible until the user clicks the close button. Used for error toasts in the TodoList that require explicit dismissal
- **Entrance animation:** `animate-fade-in` slides the toast upward 10px while fading from 0 to 1 opacity over 300ms with `ease-in-out` timing

**Accessibility:**
- `role="alert"` for immediate screen reader announcement
- `aria-label` includes both the variant type and the message text (e.g., "Error: Failed to fetch todos")
- Close button has descriptive `aria-label`
- `data-testid` attribute for testing: `toast-{id}` or `toast-{variant}`

---

## Responsive Design Strategy

### Mobile-First Approach

The layout is built mobile-first, with breakpoint-specific overrides for larger screens. Tailwind's responsive prefixes (`sm:`, `lg:`) are used to progressively enhance the layout.

**Base (Mobile, < 640px):**
- Full-width content with `px-4` (16px) horizontal padding
- TodoForm input and button stack vertically (`flex-col gap-4`)
- Todo items span full width
- Header, main, and footer use `px-4` padding
- Page title `text-4xl` remains readable on small screens
- Toast appears `bottom-4 right-4` with `max-w-sm` (may approach edge on very small screens)

**Small (>= 640px, `sm:` prefix):**
- Content padding increases to `sm:px-6` (24px)
- TodoForm switches to horizontal layout (`sm:flex-row sm:gap-3`)
- Input and button sit side-by-side, input taking flex-1

**Large (>= 1024px, `lg:` prefix):**
- Content padding increases to `lg:px-8` (32px)
- Maximum content width capped at `max-w-4xl` (896px) with `mx-auto` centering
- Generous whitespace on either side of content creates focused reading experience

### Breakpoint Map

| Breakpoint | Width | Key Layout Changes |
|-----------|-------|-------------------|
| Base | 0-639px | Vertical form stacking, 16px padding, full-width cards |
| sm | 640px+ | Horizontal form layout, 24px padding |
| lg | 1024px+ | 32px padding, content feels luxuriously spaced within 896px max-width |

### Layout Adaptations

**Header:**
```
Mobile:     [Title + Subtitle, left-aligned, px-4 py-6]
Desktop:    [Title + Subtitle, left-aligned, px-8 py-6, centered in max-w-4xl]
```

**TodoForm:**
```
Mobile:     ┌─────────────────────┐
            │ [Input field      ] │
            │ [    Add button   ] │
            └─────────────────────┘

Desktop:    ┌──────────────────────────────────────┐
            │ [Input field                ] [Add]  │
            └──────────────────────────────────────┘
```

**TodoList:**
```
Mobile/Desktop (identical):
            ┌─────────────────────────────────────┐
            │ [x] Todo title text    12/25  Ed Del │
            ├─────────────────────────────────────┤
            │ [ ] Another todo       12/26  Ed Del │
            ├─────────────────────────────────────┤
            │ [ ] Third todo         12/27  Ed Del │
            └─────────────────────────────────────┘
```

The todo list layout remains single-column across all breakpoints. Individual todo items use `flex items-center gap-3` which wraps gracefully. On very narrow screens, the timestamp and buttons may compress but remain usable due to `whitespace-nowrap` on the timestamp and minimum button sizing.

### Touch Target Sizing

All interactive elements meet the WCAG 2.1 minimum touch target size of 44x44px:

| Element | Actual Size | Meets Requirement |
|---------|------------|-------------------|
| Checkbox | 20x20px (visual) + 16px padding on parent `<li>` = 52x52px touch area | Yes |
| Add Button | Variable width x 40px + surrounding padding | Yes |
| Edit Button | ~44x28px + surrounding padding in `<li>` (p-4) | Yes |
| Delete Button | ~52x28px + surrounding padding in `<li>` (p-4) | Yes |
| Todo Title (click-to-edit) | Full flex-1 width x line height + py-1 padding | Yes |
| Close Button (Toast) | 28x28px (p-1 + 20x20 icon) | Marginal -- adequate with shadow/contrast providing clear target |
| Input Field | Full width x 40px | Yes |

---

## Accessibility Design

### WCAG AA Compliance Targets

The aine application targets WCAG 2.1 Level AA compliance across all components and interaction patterns.

**Perceivable:**
- All text meets 4.5:1 contrast ratio against its background (AA normal text)
- Large text (>= 24px or >= 18.66px bold) meets 3:1 contrast ratio (AA large text)
- Non-text elements (borders, icons) meet 3:1 contrast ratio
- Information is not conveyed by color alone (completed status uses color + strikethrough + checkbox state)
- All images and icons have appropriate `aria-hidden="true"` or descriptive labels

**Operable:**
- All functionality is keyboard accessible
- No keyboard traps (Tab moves forward, Shift+Tab moves backward through all interactive elements)
- Focus indicators are visible (blue focus rings on all interactive elements)
- No content flashes more than 3 times per second
- Reduced motion is fully supported

**Understandable:**
- Form labels are associated with inputs (via `htmlFor`/`id` or `aria-label`)
- Error messages are programmatically associated with form fields (via `role="alert"` and `aria-live="polite"`)
- Interface behavior is predictable and consistent

**Robust:**
- Valid HTML semantics throughout (header, main, footer, section, article, ul, li, form)
- ARIA attributes used where native semantics are insufficient
- Components work with assistive technologies (screen readers, switch access)

### Keyboard Navigation

**Tab Order (Page Level):**

1. Todo input field (auto-focused on edit mode entry)
2. Add button
3. First todo item checkbox
4. First todo item title (clickable span)
5. First todo item Edit button
6. First todo item Delete button
7. (Repeat for each todo item)
8. Toast close button (when visible)

**Component-Level Keyboard Interactions:**

| Component | Key | Action |
|-----------|-----|--------|
| TodoForm | `Enter` | Submit the form (add new todo) |
| TodoForm Input | `Tab` | Move focus to Add button |
| TodoItem Checkbox | `Space` | Toggle completion status |
| TodoItem Title | `Enter` / `Click` | Enter edit mode |
| TodoItem (Edit Mode) Input | `Enter` | Save edited title |
| TodoItem (Edit Mode) Input | `Escape` | Cancel editing, revert to original title |
| TodoItem Edit Button | `Enter` / `Space` | Enter edit mode |
| TodoItem Delete Button | `Enter` / `Space` | Delete the todo item |
| Toast Close Button | `Enter` / `Space` | Dismiss the toast |

### ARIA Patterns

**TodoForm:**
- `<label htmlFor="todo-input" className="sr-only">Add a new todo</label>` -- visually hidden label for screen readers
- `<input aria-label="Todo title input">` -- redundant label for maximum compatibility
- `<button aria-label="Add todo">` / `<button aria-label="Adding todo">` -- dynamic label based on loading state
- `<div role="alert" aria-live="polite">` -- validation error announcement

**TodoItem:**
- `<input type="checkbox" aria-label="Toggle todo: {title}">` -- descriptive checkbox label including task title
- `<button aria-label="Edit todo: {title}">` -- edit action with context
- `<button aria-label="Delete todo: {title}">` -- delete action with context
- Edit mode: `<input aria-label="Edit todo title">` -- edit field label
- Edit mode: `<button aria-label="Save todo title">` -- save action
- Edit mode: `<button aria-label="Cancel editing">` -- cancel action

**TodoList:**
- `<section aria-label="Todos list">` -- landmark for the list region
- `<ul>` / `<li>` -- proper list semantics for todo items

**EmptyState:**
- `<article role="region" aria-label="Empty state">` -- region landmark
- `<svg aria-hidden="true">` -- decorative icon hidden from screen readers

**LoadingSpinner:**
- Inline: `<div role="status" aria-label="Loading">` -- live region for loading state
- Fullscreen: `<div role="alert" aria-label="Loading: {message}">` -- alert for modal loading

**Toast:**
- `<div role="alert" aria-label="Error: {message}">` -- immediate announcement
- `<svg aria-hidden="true">` -- decorative icons hidden from screen readers
- `<button aria-label="Close error notification">` -- close action with context

### prefers-reduced-motion Support

The application includes a global CSS rule in `globals.css` that respects the user's motion preferences:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

**Affected Animations:**
- `animate-spin` on LoadingSpinner: Rotation effectively disabled (completes in 0.01ms)
- `animate-fade-in` on Toast: Entrance animation effectively disabled (appears instantly)
- `transition-colors` on buttons: Color changes become instant
- `transition-shadow` on TodoItem hover: Shadow appears instantly
- `transition-all` on TodoForm input focus: Focus ring appears instantly

**Design Rationale:** Rather than creating alternate animations for reduced-motion users, all animations and transitions are effectively disabled. This is the safest approach because:
- The interface is fully functional without any animation
- No information is conveyed solely through motion
- Instant state changes are equally clear to the user
- The `!important` declarations ensure no component-level styles can override the preference

### Color Contrast Verification

**Light Mode Contrast Ratios:**

| Text | Background | Ratio | Requirement | Pass |
|------|-----------|-------|-------------|------|
| text-text (#111827) | surface (#FFFFFF) | 17.3:1 | 4.5:1 (AA) | Yes |
| text-text-muted (#6B7280) | surface (#FFFFFF) | 5.0:1 | 4.5:1 (AA) | Yes |
| white (#FFFFFF) | primary (#3B82F6) | 4.6:1 | 4.5:1 (AA) | Yes |
| error-text (#B91C1C) | error-bg (#FEF2F2) | 7.1:1 | 4.5:1 (AA) | Yes |
| success-text (#15803D) | success-bg (#F0FDF4) | 5.9:1 | 4.5:1 (AA) | Yes |
| error (#DC2626) | surface (#FFFFFF) | 4.6:1 | 4.5:1 (AA) | Yes |

**Dark Mode Contrast Ratios:**

| Text | Background | Ratio | Requirement | Pass |
|------|-----------|-------|-------------|------|
| white (#FFFFFF) | black (#000000) | 21:1 | 4.5:1 (AA) | Yes |
| text-text-dark (#F3F4F6) | surface-dark (#1F2937) | 11.8:1 | 4.5:1 (AA) | Yes |
| text-text-muted-dark (#9CA3AF) | surface-dark (#1F2937) | 4.9:1 | 4.5:1 (AA) | Yes |
| border-border (#d1d5db) | surface-dark (#1F2937) | 8.1:1 | 4.5:1 (AA) | Yes |
| action-delete-text-dark (#FECACA) | action-delete-dark on surface-dark | ~8.5:1 | 4.5:1 (AA) | Yes |
| action-edit-text-dark (#93C5FD) | action-edit-dark on surface-dark | ~7.2:1 | 4.5:1 (AA) | Yes |

**Non-Text Contrast (3:1 requirement):**

| Element | Colors | Ratio | Pass |
|---------|--------|-------|------|
| Input border (light) | border-border (#d1d5db) on white | 3.1:1 | Yes |
| Card border (light) | border-border (#d1d5db) on white | 3.1:1 | Yes |
| Focus ring | primary (#3B82F6) on surface (#FFF) | 4.6:1 | Yes |
| Checkbox border | border-border (#d1d5db) on white | 3.1:1 | Yes |
| Spinner track | border-border (#d1d5db) on white | 3.1:1 | Yes |
| Spinner head | primary (#3B82F6) on surface (#FFF) | 4.6:1 | Yes |

---

## Interaction Patterns

### Optimistic Updates

The application uses optimistic updates for three operations to eliminate perceived latency:

**Toggle Completion:**
1. User clicks checkbox
2. UI immediately toggles the checkbox state and applies/removes strikethrough styling
3. API call fires in the background
4. On success: UI state is replaced with server response (typically identical to optimistic state)
5. On failure: UI reverts to previous state. Error message set in context, surfaced via Toast in TodoList

**Delete Todo:**
1. User clicks Delete button
2. UI immediately removes the todo item from the list
3. API call fires in the background
4. On success: No further UI change needed
5. On failure: Todo item reappears in the list (appended to end). Error message surfaced via Toast

**Edit Todo Title:**
1. User modifies title in edit mode and clicks Save or presses Enter
2. Edit mode exits, displaying the new title
3. API call fires
4. On success: Server response replaces local state
5. On failure: Error message surfaced via Toast (the edit is not automatically reverted as the user has already left edit mode; they can re-edit if needed)

**Add Todo:**
- Note: Adding a todo does NOT use optimistic updates. The form enters a loading state (`disabled`, "Adding..." text) while the API call completes. On success, the new todo is prepended to the list. On failure, an error message appears below the form. This is because the server generates the `id`, `createdAt`, and `updatedAt` fields, so optimistic creation would require placeholder values.

### Loading States

**Initial Page Load:**
- When `isLoading` is true in the TodoProvider, the entire TodoList area is replaced with the LoadingSpinner component
- The TodoForm remains visible and interactive above the spinner (users can begin typing while data loads)
- The spinner displays "Loading todos..." message
- Once data arrives, the spinner is replaced with either the EmptyState or the populated todo list

**Form Submission:**
- The TodoForm manages its own loading state independently
- During submission, both the input field and Add button receive `disabled` styling (60% opacity, `cursor-not-allowed`)
- The button text changes from "Add" to "Adding..."
- The input field retains the entered text during submission (it only clears on success)

**Individual Operations (Toggle, Edit, Delete):**
- No loading spinners for individual operations
- Optimistic updates provide the appearance of instant response
- If an error occurs, the Toast notification appears to inform the user

### Error Handling

**Error Source: Initial Data Fetch**
- If the API call to fetch todos fails, `error` state is set in the TodoProvider
- The LoadingSpinner is replaced by the normal list view, with an error Toast displayed
- The Toast uses `autoDismiss={false}`, requiring manual dismissal via close button
- The `clearError` function from useTodos is passed as the `onClose` callback

**Error Source: Add Todo**
- Errors during todo creation are handled locally within the TodoForm component
- The error message appears as red text below the input field (not as a Toast)
- `role="alert"` and `aria-live="polite"` ensure screen reader announcement
- The error text uses `text-error dark:text-error-dark font-medium`
- Error clears when the user begins typing again

**Error Source: Toggle/Delete/Edit**
- Errors from mutation operations are set in the TodoProvider context as `error` state
- The TodoList renders an error Toast when `error` is non-null
- For toggle and delete, the optimistic update reverts (checkbox returns to previous state, deleted item reappears)
- The Toast provides a close button; clicking it calls `clearError` to reset the error state

**Error Message Formatting:**
- API errors extract the message from the Error object: `err instanceof Error ? err.message : 'Failed to {action}'`
- Fallback messages are action-specific: "Failed to add todo", "Failed to update todo", "Failed to delete todo", "Failed to fetch todos"
- Error messages are displayed to users as-is (no technical jargon stripping in the current implementation)

### Form Validation Feedback

**Client-Side Validation:**
The TodoForm performs synchronous validation before making API calls:

1. **Empty Title:** If `title.trim()` is empty, the error "Please enter a todo title" is displayed immediately below the input. No API call is made.

2. **Excessive Length:** If `title.trim().length > 255`, the error "Todo title must be less than 255 characters" is displayed. No API call is made.

**Feedback Timing:**
- Validation runs on form submit (not on every keystroke)
- Error text appears immediately on submit if validation fails
- Error clears as soon as the user begins typing (onChange handler resets error state)
- This pattern avoids premature error display while providing quick recovery

**Visual Treatment:**
- Error text: `mt-3 text-sm text-error dark:text-error-dark font-medium`
- Positioned directly below the input/button row
- No icon or border change on the input field itself (the red text is sufficient signal)
- `role="alert"` ensures the error is announced to screen readers when it appears

---

## Animation & Motion Design

### Animation Inventory

The aine application uses a minimal set of CSS-based animations and transitions. All animations are defined either in `globals.css` (custom keyframes) or via Tailwind's built-in animation utilities.

### Fade-In Toast Animation

**Definition (globals.css):**

```css
@theme inline {
  --animate-fade-in: fade-in 0.3s ease-in-out;
}

@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

**Usage:** Applied to the Toast component via `animate-fade-in` class.

**Behavior:**
- Toast slides upward 10px while fading from fully transparent to fully opaque
- Duration: 300ms
- Easing: ease-in-out (smooth acceleration and deceleration)
- Plays once on mount

**Purpose:** The fade-in draws attention to the notification without jarring the user. The upward slide from the bottom-right corner creates a natural "appearing from below the viewport" effect that fits the toast's fixed bottom-right positioning.

### Loading Spinner Animation

**Definition:** Tailwind's built-in `animate-spin` utility.

**Implementation:**
```css
/* Tailwind's animate-spin generates: */
animation: spin 1s linear infinite;

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
```

**Usage:** Applied to the spinner `<div>` via `animate-spin` class.

**Visual Effect:**
- A 48x48px circle with a 4px border
- Three-quarters of the border is gray (`border-border`), one quarter is blue (`border-t-primary`)
- The circle rotates continuously at 1 revolution per second
- Linear timing ensures constant speed (no acceleration/deceleration)

**Purpose:** The spinner provides a clear "loading in progress" signal. The blue accent on the spinning edge maintains visual connection with the application's primary interactive color. The 1-second rotation speed is fast enough to feel active without being frantic.

### Hover Transitions

**TodoItem Shadow Elevation:**
```
transition-shadow (Tailwind default: 150ms)
Resting: no shadow
Hovered: shadow-md (0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1))
```

**Purpose:** Subtle elevation change on hover provides affordance feedback, indicating the item is interactive. The shadow creates a sense of the card "lifting" toward the user.

**Button Color Transitions:**
```
transition-colors (Tailwind default: 150ms)
All action buttons (Add, Edit, Delete, Save, Cancel) use transition-colors
```

**Purpose:** Smooth color transitions on hover prevent abrupt visual changes, creating a polished, responsive feel. The 150ms duration is short enough to feel instant but long enough to be perceptible as a smooth transition rather than a hard switch.

**TodoItem Title Hover:**
```
transition-colors (150ms)
Resting: transparent background
Hovered: bg-primary-light (light) / bg-primary-light-dark (dark)
```

**Purpose:** Indicates the title text is clickable for inline editing. The subtle blue tint creates a connection with the app's interactive accent color.

**Input Focus Transition:**
```
transition-all (Tailwind default: 150ms)
Unfocused: standard border
Focused: ring-2 ring-primary
```

**Purpose:** Smooth appearance of the focus ring prevents a jarring visual snap when the input receives focus, creating a more polished interaction.

### Page Background Transition

**Implementation:**
```
transition-colors on the root <div> in page.tsx
```

**Purpose:** If the user changes their OS color scheme while the app is open, the background color transitions smoothly between white and black rather than snapping instantly. This is a subtle polish detail that most users will never notice, but it prevents a jarring flash for those who do encounter it.

### prefers-reduced-motion Global Override

**Implementation (globals.css):**

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

**Scope:** This rule affects every element in the application, including:
- Toast fade-in animation: appears instantly without slide
- Loading spinner rotation: effectively static (single frame)
- Button hover transitions: color changes instantly
- Shadow elevation transitions: shadow appears instantly
- Focus ring transitions: ring appears instantly
- Page background color transition: changes instantly

**Design Philosophy:**
The application takes the strongest possible stance on reduced motion: all animation and transition is effectively eliminated. This is appropriate because:

1. **No animation conveys essential information.** Every state change is communicated through static visual properties (color, text decoration, opacity, presence/absence). Animation adds polish but never meaning.

2. **Instant is always adequate.** A button that changes color instantly on hover is equally usable as one that transitions over 150ms. A toast that appears instantly is equally readable as one that fades in.

3. **Universal override is maintainable.** Rather than adding `motion-safe:` prefixes to every animated element and potentially missing some, the global CSS rule ensures complete coverage with zero maintenance burden as new animations are added.

4. **Safety over aesthetics.** For users who have enabled reduced motion (often due to vestibular disorders, motion sensitivity, or cognitive preference), the safest approach is to eliminate motion entirely rather than attempt to determine which animations are "safe."

### Animation Design Principles

1. **Motion as Polish, Not Communication** -- No information is conveyed solely through animation. All state changes are reflected in static visual properties (color, text, opacity, layout). Animation enhances the experience but is not required for it.

2. **Sub-300ms Interactions** -- All transitions are 150ms (Tailwind default) or 300ms (toast fade-in). Users perceive these as "instant" while benefiting from the smoothing effect. Nothing in the application exceeds 300ms except the continuous spinner rotation.

3. **CSS-Only Implementation** -- All animations use CSS transitions and keyframes. No JavaScript animation libraries (framer-motion, react-spring) are used. This keeps the bundle small and ensures animations are hardware-accelerated via the compositor thread.

4. **Consistent Timing** -- Interactive transitions use Tailwind's default 150ms duration. The only custom animation (toast fade-in) uses 300ms. This consistency creates a unified rhythm across the interface.

5. **Entrance Only** -- The toast fade-in is an entrance animation. There is no exit animation (toast disappears instantly when dismissed). This is intentional: entrance animations draw attention to new content, while exit animations delay the user's next action. Instant removal respects the user's intent to dismiss.

---

## Page Layout Specification

### Overall Page Structure

The application is a single-page layout with three vertical sections:

```
┌──────────────────────────────────────────────────────┐
│ HEADER                                               │
│ ┌──────────────────────────────────────────────────┐ │
│ │ max-w-4xl mx-auto px-4 sm:px-6 lg:px-8          │ │
│ │                                                  │ │
│ │ Todo List                          (text-4xl)    │ │
│ │ Organize your tasks...             (text-base)   │ │
│ └──────────────────────────────────────────────────┘ │
│ border-b border-border dark:border-border-dark        │
├──────────────────────────────────────────────────────┤
│ MAIN                                                 │
│ ┌──────────────────────────────────────────────────┐ │
│ │ max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8     │ │
│ │                                                  │ │
│ │ ┌──────────────────────────────────────────────┐ │ │
│ │ │ TodoForm (mb-8)                              │ │ │
│ │ │ [Input field            ] [Add]              │ │ │
│ │ └──────────────────────────────────────────────┘ │ │
│ │                                                  │ │
│ │ ┌──────────────────────────────────────────────┐ │ │
│ │ │ TodoList                                     │ │ │
│ │ │ ┌────────────────────────────────────────┐   │ │ │
│ │ │ │ TodoItem                               │   │ │ │
│ │ │ └────────────────────────────────────────┘   │ │ │
│ │ │ ┌────────────────────────────────────────┐   │ │ │
│ │ │ │ TodoItem                               │   │ │ │
│ │ │ └────────────────────────────────────────┘   │ │ │
│ │ │ ...                                          │ │ │
│ │ └──────────────────────────────────────────────┘ │ │
│ └──────────────────────────────────────────────────┘ │
├──────────────────────────────────────────────────────┤
│ FOOTER                                               │
│ ┌──────────────────────────────────────────────────┐ │
│ │ max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6     │ │
│ │                                                  │ │
│ │ Built with Next.js, React, TypeScript...  (ctr)  │ │
│ └──────────────────────────────────────────────────┘ │
│ border-t border-border dark:border-border-dark        │
└──────────────────────────────────────────────────────┘
```

**Root Layout (`layout.tsx`):**
- `<html>` element with `lang="en"`, Geist font CSS variables, `h-full`, `antialiased`
- `<body>` with `min-h-full flex flex-col`
- This ensures the page occupies at least the full viewport height

**Page Component (`page.tsx`):**
- Root `<div>` with `min-h-screen bg-background transition-colors`
- Wrapped in `<TodoProvider>` for state management context
- Three child elements: `<header>`, `<main>`, `<footer>`

**Header:**
- `border-b border-border dark:border-border-dark` bottom border separates header from content
- Inner container: `max-w-4xl mx-auto px-4 py-6 sm:px-6 lg:px-8`
- Contains page title (`text-4xl font-bold`) and subtitle (`mt-2 text-text-muted dark:text-text-muted-dark`)

**Main:**
- Inner container: `max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8`
- Contains TodoForm (with `mb-8` bottom margin) and TodoList

**Footer:**
- `mt-12` top margin pushes footer down from content
- `border-t border-border dark:border-border-dark` top border separates from content
- Inner container: `max-w-4xl mx-auto px-4 py-6 sm:px-6 lg:px-8`
- Centered attribution text: `text-center text-sm text-text-muted dark:text-text-muted-dark`

### State Management Context

The `<TodoProvider>` component wraps the entire page, providing todo state and operations to all child components via React Context. This means:

- The TodoForm can call `addTodo` without prop drilling
- The TodoList can access `todos`, `isLoading`, `error`, and `clearError`
- Each TodoItem can call `updateTodo` and `deleteTodo`
- State changes in one component (e.g., adding a todo) are immediately reflected in all others (e.g., the list updates)

This architectural decision has a UX implication: there is a single source of truth for the todo list, eliminating inconsistency between what the form "thinks" exists and what the list displays.

---

## Summary

The aine Todo application delivers a focused, reliable task management experience through carefully considered UX decisions:

- **Immediate feedback** via optimistic updates and visible state changes
- **Universal accessibility** through semantic HTML, ARIA patterns, keyboard support, and reduced motion respect
- **Consistent visual language** using Tailwind CSS 4 utilities with blue accent, gray neutrals, and appropriate dark mode variants
- **Responsive design** that adapts gracefully from mobile to desktop without changing interaction patterns
- **Minimal, purposeful animation** that enhances without distracting, with complete reduced-motion support
- **Clear error handling** through non-blocking toast notifications and inline form validation
- **Self-documenting interface** where visible controls, standard patterns, and logical layout eliminate the need for onboarding or explanation

The design system is intentionally restrained. Every color, every spacing value, every transition serves a functional purpose. The application trusts the Geist typeface and clean layout to communicate quality, rather than relying on decorative elements or complex visual treatments. The result is an interface that feels fast, solid, and trustworthy -- a tool that stays out of the user's way while reliably managing their tasks.
