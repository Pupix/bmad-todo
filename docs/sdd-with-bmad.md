# Spec-Driven Development with BMAD

This document explains how the BMAD (Business Model Agent-Driven) framework drives development in this project. All code changes should flow from specifications, not ad-hoc decisions.

## The BMAD Artifact Chain

Artifacts flow in a strict upstream → downstream direction. Changes to upstream documents cascade to downstream ones.

```
PRD (prd.md)
  ↓ defines requirements
Architecture (architecture.md)
  ↓ defines technical decisions
UX Design Specification (ux-design-specification.md)
  ↓ defines visual/interaction patterns
Epics & Stories (epics.md)
  ↓ breaks into implementable work
Implementation Stories (_bmad-output/implementation-artifacts/)
  ↓ executed by developers/agents
Code → Tests → Verification
```

## Artifact Locations

| Artifact | Path | Purpose |
|----------|------|---------|
| PRD | `_bmad-output/planning-artifacts/prd.md` | Functional & non-functional requirements |
| Architecture | `_bmad-output/planning-artifacts/architecture.md` | Tech stack, API patterns, project structure |
| UX Spec | `_bmad-output/planning-artifacts/ux-design-specification.md` | Design system, component specs, accessibility |
| Epics | `_bmad-output/planning-artifacts/epics.md` | Story breakdown with acceptance criteria |
| Readiness Report | `_bmad-output/planning-artifacts/implementation-readiness-report-*.md` | Pre-implementation validation |
| Product Brief | `_bmad-output/planning-artifacts/product-brief.md` | High-level vision and scope |
| Story Files | `_bmad-output/implementation-artifacts/STORY-*.md` | Completion evidence per story |
| Sprint Status | `_bmad-output/implementation-artifacts/sprint-status.yaml` | Sprint tracking |
| QA Reports | `QA_*.md` | Coverage, accessibility, security, performance |

## How to Make Changes

### Adding a New Feature

1. **Check the PRD** — Is this feature in scope? If not, update the PRD first.
2. **Check Architecture** — Does the architecture support this? If not, update architecture decisions.
3. **Check UX Spec** — Are the UI patterns defined? If not, add component specs.
4. **Create/Update Epic & Story** — Add acceptance criteria in BDD format (Given/When/Then).
5. **Implement** — Follow the architecture patterns (lib/ for shared code, hooks/ for state, app/components/ for UI).
6. **Write Tests** — Component tests co-located, API tests in tests/, E2E in tests/e2e/.
7. **Create Completion Report** — Add a STORY-X-Y file in implementation-artifacts/ with evidence.
8. **Update Sprint Status** — Mark the story as done in sprint-status.yaml.

### Fixing a Bug

1. Identify which story/AC the bug relates to.
2. Fix the code.
3. Update the relevant story file with a note about the fix.
4. Ensure tests cover the fix.

### Using BMAD Skills

BMAD agents are available via Claude Code skills (see `.claude/skills/`):

- `/bmad-help` — Get guidance on what to do next
- `/bmad-create-prd` — Create or update the PRD
- `/bmad-create-architecture` — Define technical architecture
- `/bmad-create-ux-design` — Plan UX specifications
- `/bmad-create-epics-and-stories` — Break requirements into stories
- `/bmad-dev-story` — Implement a story from its spec file
- `/bmad-code-review` — Run adversarial code review
- `/bmad-sprint-status` — Check sprint progress

## Key Principles

1. **Specs drive code, not the reverse.** If the code doesn't match the spec, either fix the code or update the spec with justification.
2. **Every story has evidence.** Implementation stories include test counts, file paths, and AC verification.
3. **Architecture is enforced.** All AI agents must follow naming conventions, file structure, and patterns defined in architecture.md.
4. **Upstream changes cascade.** If you change the PRD, verify architecture, UX, and epics still align.
