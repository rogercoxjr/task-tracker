# Implementation Plan: House Theme Selector

**Branch**: `002-house-theme-selector` | **Date**: 2025-10-30 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-house-theme-selector/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Enable child users to select and apply one of four Harry Potter house themes (Gryffindor, Hufflepuff, Ravenclaw, Slytherin) to personalize their UI experience. The selected theme applies house-specific colors and styling consistently across all pages, persists across sessions, and is stored in the user's profile. This feature enhances child engagement and motivation through visual personalization while maintaining WCAG AA accessibility standards.

**Technical Approach**: Extend the existing Prisma User model with a `selectedTheme` enum field. Implement a React context provider to manage theme state client-side. Use Tailwind CSS custom properties (CSS variables) to define house-specific color palettes. Create a simple house selector component accessible from the app header. Implement server-side theme loading via Next.js API routes and client-side theme application via React Context API.

## Technical Context

**Language/Version**: TypeScript 5.x (Next.js 14 App Router project)
**Primary Dependencies**: Next.js 14, React 18, Tailwind CSS 3.x, Prisma ORM, NextAuth
**Storage**: PostgreSQL (existing database - extend User model)
**Testing**: Jest + React Testing Library (contract tests for theme API), Playwright (integration tests for theme selection flow)
**Target Platform**: Web browser (Chrome, Firefox, Safari, Edge - last 2 versions)
**Project Type**: Web application (frontend/backend in Next.js monorepo)
**Performance Goals**: Theme application <2 seconds on load, theme switching <100ms overhead, WCAG AA contrast 4.5:1
**Constraints**: Child-only feature (no parent theming), 4 fixed house themes, immediate UI update without page refresh, 100% session persistence
**Scale/Scope**: 4 house themes, 1 new database field, 1 theme selector component, CSS variable system for colors, extends existing child user dashboard

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Verify compliance with `.specify/memory/constitution.md` core principles:

- [x] **Principle I - Specification-First**: Complete spec.md exists with prioritized user stories (P1: Selection & Consistency, P2: Changing & Visual Identity)
- [x] **Principle II - Incremental Delivery**: Each user story is independently testable (P1 stories can be delivered separately from P2)
- [x] **Principle III - Test-First**: Testing strategy defined - contract tests for theme GET/POST APIs, integration tests for theme selection flow, accessibility tests for WCAG compliance
- [x] **Principle IV - Clear Structure**: Web application structure (Next.js App Router: `app/`, `components/`, `lib/`, `prisma/`)
- [x] **Principle V - Quality Gates**: Phase 0 research validates theme approach, Phase 1 design creates data model and contracts, incremental user story delivery with checkpoints

**Complexity Violations**: None - feature adheres to all constitution principles.

## Project Structure

### Documentation (this feature)

```text
specs/002-house-theme-selector/
├── plan.md              # This file (/speckit.plan output)
├── spec.md              # Feature specification (already exists)
├── research.md          # Phase 0 output (theme system approach, CSS strategy)
├── data-model.md        # Phase 1 output (User.selectedTheme enum, theme definitions)
├── quickstart.md        # Phase 1 output (how to select and apply themes)
├── contracts/           # Phase 1 output (API contracts for theme operations)
│   ├── GET-user-theme.md
│   └── POST-user-theme.md
├── checklists/          # Feature quality validation
│   └── requirements.md  # Spec quality checklist (already exists)
└── tasks.md             # Phase 2 output (/speckit.tasks - NOT created by plan)
```

### Source Code (repository root)

```text
# Web Application Structure (Next.js 14 App Router)

app/                           # Next.js App Router pages and layouts
├── api/
│   └── themes/
│       ├── route.ts           # GET/POST /api/themes (current user theme)
│       └── [userId]/
│           └── route.ts       # GET /api/themes/[userId] (for admin view)
├── (child)/                   # Child-only route group
│   └── layout.tsx             # Child layout with ThemeProvider
└── components/
    ├── HouseSelector.tsx      # Theme selector UI component
    └── HouseThemeProvider.tsx # React Context for theme state

components/                    # Shared React components
└── ui/                        # Base UI components (extend for theming)

lib/                           # Utility functions and configs
├── themes/
│   ├── theme-config.ts        # House theme definitions (colors, names)
│   ├── theme-context.tsx      # Theme React Context
│   └── apply-theme.ts         # Client-side theme application logic
└── db.ts                      # Prisma client (existing)

prisma/
├── schema.prisma              # Database schema (extend User model)
└── migrations/
    └── [timestamp]_add_user_theme/ # Migration for selectedTheme field

public/
└── themes/                    # Static theme assets (optional emblems)
    ├── gryffindor.svg
    ├── hufflepuff.svg
    ├── ravenclaw.svg
    └── slytherin.svg

tests/
├── contract/
│   └── theme-api.test.ts      # Theme API contract tests
├── integration/
│   ├── theme-selection.spec.ts # E2E theme selection flow (Playwright)
│   └── theme-persistence.spec.ts # E2E theme persistence across sessions
└── unit/
    ├── theme-config.test.ts   # Theme configuration unit tests
    └── apply-theme.test.ts    # Theme application logic tests
```

**Structure Decision**: Web application structure using Next.js 14 App Router. Theme logic resides in `lib/themes/` for reusability. API routes in `app/api/themes/` handle server-side persistence. Child-only layout wraps theme provider for automatic theme loading. Extends existing User model via Prisma migration.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations - table not needed.

## Phase 0: Research & Discovery

**Objective**: Resolve technical unknowns about theme implementation approach, CSS strategy, and integration with existing Next.js/Tailwind setup.

### Research Questions

1. **Theme Storage Strategy**: Where and how to store theme preference (database field vs localStorage vs cookie)?
   - **Decision Needed**: Database field on User model (survives logout, works cross-device)
   - **Alternatives**: localStorage (device-specific), cookie (limited size, sent with every request)

2. **CSS Theming Approach**: How to implement dynamic theming with Tailwind CSS?
   - **Decision Needed**: CSS custom properties (variables) + Tailwind config extend
   - **Alternatives**: Class swapping (clunky), separate CSS files (bundle bloat), inline styles (poor DX)

3. **Theme Application Timing**: When and how to apply theme on page load to avoid flicker?
   - **Decision Needed**: Server-side theme injection + React Context hydration
   - **Alternatives**: Client-only (FOUC), blocking script (delays render)

4. **Integration with NextAuth**: How to load theme preference with user session?
   - **Decision Needed**: Extend NextAuth session callback to include selectedTheme
   - **Alternatives**: Separate API call (extra request), fetch on every page (wasteful)

### Research Tasks (15-30 min each)

| Task | Duration | Deliverable |
|------|----------|-------------|
| Research Tailwind CSS custom properties strategy for dynamic theming | 20 min | Document in research.md: recommended approach, code examples |
| Research Next.js App Router theme loading patterns (SSR + hydration) | 25 min | Document in research.md: server/client sync strategy, FOUC prevention |
| Research WCAG AA contrast calculation and validation tools | 15 min | Document in research.md: contrast checker tools, testing strategy |
| Research React Context vs Zustand vs Jotai for theme state management | 20 min | Document in research.md: comparison table, recommendation (React Context for simplicity) |

**Output**: `research.md` documenting:
- Recommended theme storage: Prisma User model with `selectedTheme` enum
- Recommended CSS approach: Tailwind CSS variables + `data-theme` attribute
- Recommended state management: React Context API
- Theme loading strategy: NextAuth session extension + SSR injection
- Contrast validation: Use `contrast-ratio` npm package in tests

## Phase 1: Design Artifacts

**Prerequisites**: Phase 0 research complete, all NEEDS CLARIFICATION resolved

### Data Model

**Output**: `data-model.md`

#### Entities

**User** (extend existing model)
- `selectedTheme`: Enum (GRYFFINDOR, HUFFLEPUFF, RAVENCLAW, SLYTHERIN, NONE) - NULLABLE, defaults to NONE
- Relationship: One user has zero or one selected theme

**HouseTheme** (configuration, not database entity)
- `name`: String (Gryffindor, Hufflepuff, Ravenclaw, Slytherin)
- `primaryColor`: String (hex code for primary color)
- `secondaryColor`: String (hex code for secondary/accent color)
- `textColor`: String (hex code for text on primary background)
- `backgroundColor`: String (hex code for page background)
- Stored as TypeScript const in `lib/themes/theme-config.ts`

#### Schema Changes

```prisma
// prisma/schema.prisma

enum HouseTheme {
  GRYFFINDOR
  HUFFLEPUFF
  RAVENCLAW
  SLYTHERIN
  NONE
}

model User {
  // ... existing fields ...
  selectedTheme HouseTheme @default(NONE)
}
```

#### Validation Rules

- `selectedTheme` MUST be one of the enum values (enforced by Prisma)
- Only Child role users can modify their `selectedTheme` (enforced in API route)
- Parent users cannot set `selectedTheme` (API returns 403 if attempted)

### API Contracts

**Output**: `contracts/` directory

#### Contract 1: Get Current User Theme

**File**: `contracts/GET-user-theme.md`

```markdown
# GET /api/themes

Get the currently authenticated user's selected house theme.

**Auth**: Required (NextAuth session)
**Role**: Child (Parents return 403)

## Request

GET /api/themes

## Response 200 OK

{
  "theme": "GRYFFINDOR" | "HUFFLEPUFF" | "RAVENCLAW" | "SLYTHERIN" | "NONE"
}

## Response 401 Unauthorized

{ "error": "Not authenticated" }

## Response 403 Forbidden

{ "error": "Theme selection is only available for child users" }

## Contract Tests

- [x] Returns 401 when not authenticated
- [x] Returns 403 when user role is Parent
- [x] Returns 200 with theme "NONE" for child with no theme selected
- [x] Returns 200 with correct theme for child with theme selected
```

#### Contract 2: Update User Theme

**File**: `contracts/POST-user-theme.md`

```markdown
# POST /api/themes

Update the currently authenticated user's selected house theme.

**Auth**: Required (NextAuth session)
**Role**: Child (Parents return 403)

## Request

POST /api/themes
Content-Type: application/json

{
  "theme": "GRYFFINDOR" | "HUFFLEPUFF" | "RAVENCLAW" | "SLYTHERIN" | "NONE"
}

## Response 200 OK

{
  "theme": "GRYFFINDOR",
  "updated": true
}

## Response 400 Bad Request

{ "error": "Invalid theme value" }

## Response 401 Unauthorized

{ "error": "Not authenticated" }

## Response 403 Forbidden

{ "error": "Theme selection is only available for child users" }

## Contract Tests

- [x] Returns 401 when not authenticated
- [x] Returns 403 when user role is Parent
- [x] Returns 400 when theme value is invalid
- [x] Returns 200 and persists theme for valid child request
- [x] Returns 200 and allows changing from one theme to another
- [x] Returns 200 and allows setting theme to NONE (reset)
```

### Quickstart

**Output**: `quickstart.md`

```markdown
# Quickstart: House Theme Selector

This guide shows how to select and apply a house theme as a child user.

## Prerequisites

- Cox House Cup application running locally
- Child user account created
- Logged in as a child user

## Selecting a Theme

1. **Access the Theme Selector**
   - Click the house icon in the top-right corner of any page
   - Or navigate to Settings > Theme

2. **Choose Your House**
   - Click on one of the four house options:
     - Gryffindor (scarlet red and gold)
     - Hufflepuff (yellow and black)
     - Ravenclaw (blue and bronze)
     - Slytherin (green and silver)

3. **See Immediate Results**
   - The UI updates instantly with your house colors
   - Navigate to any page to see consistent theming
   - Log out and back in - your theme persists

## Changing Your Theme

- Open the house selector again
- Click a different house
- The new theme replaces the old one immediately

## Resetting to Default

- Open the house selector
- Click "Default Theme" or "None"
- The UI returns to the neutral default appearance

## For Developers

### Testing Theme Application

```typescript
// lib/themes/theme-config.ts
export const HOUSE_THEMES = {
  GRYFFINDOR: {
    name: 'Gryffindor',
    primary: '#740001',
    secondary: '#D3A625',
    // ...
  },
  // ...
}
```

### API Usage

```bash
# Get current theme
curl -X GET http://localhost:3000/api/themes \
  -H "Cookie: next-auth.session-token=YOUR_SESSION"

# Set theme
curl -X POST http://localhost:3000/api/themes \
  -H "Content-Type: application/json" \
  -H "Cookie: next-auth.session-token=YOUR_SESSION" \
  -d '{"theme": "GRYFFINDOR"}'
```
```

## Phase 2: Task Breakdown (Not Part of Plan - Run /speckit.tasks)

This phase is executed by the `/speckit.tasks` command and generates `tasks.md`.

### Foundational Tasks (must complete before user stories)

These tasks enable all user stories and must be completed first:

1. **Database Schema Migration** (20 min)
   - Create Prisma migration adding `selectedTheme` enum to User model
   - Run migration on development database
   - Verify schema update with Prisma Studio

2. **Theme Configuration Setup** (25 min)
   - Create `lib/themes/theme-config.ts` with HOUSE_THEMES constant
   - Define color palettes for all four houses + default
   - Validate WCAG AA contrast ratios (4.5:1) for each theme
   - Write unit tests for theme configuration

3. **Tailwind CSS Theme Integration** (30 min)
   - Extend `tailwind.config.js` to support CSS variables
   - Create CSS variable definitions for theme colors
   - Add `data-theme` attribute support to root HTML element
   - Test theme switching via data attribute change

4. **Theme API Routes** (25 min)
   - Implement `GET /api/themes` (returns current user theme)
   - Implement `POST /api/themes` (updates user theme)
   - Add role-based access control (child-only)
   - Write contract tests for both endpoints

### User Story 1: Child Selects and Views House Theme (P1)

**Dependencies**: All foundational tasks complete

**Tasks**:

5. **Theme Context Provider** (25 min)
   - Create `lib/themes/theme-context.tsx` with React Context
   - Implement `ThemeProvider` component wrapping child layout
   - Implement `useTheme()` hook for accessing theme state
   - Add theme loading logic on mount (fetch from API)

6. **Client-Side Theme Application** (20 min)
   - Create `lib/themes/apply-theme.ts` utility
   - Implement logic to set CSS variables based on selected theme
   - Implement logic to set `data-theme` attribute on document root
   - Write unit tests for theme application logic

7. **House Selector Component** (30 min)
   - Create `components/HouseSelector.tsx` UI component
   - Display four house options with preview colors
   - Handle click events to call theme update API
   - Show currently selected theme with visual indicator
   - Add loading state during theme application

8. **Theme Persistence on Login** (20 min)
   - Extend NextAuth session callback to include `selectedTheme`
   - Load theme from session on initial page load
   - Apply theme before first render to prevent FOUC
   - Test theme persistence across logout/login cycle

9. **Integration Test: Theme Selection Flow** (25 min)
   - Write Playwright test for complete selection flow
   - Test: Login → Open selector → Click house → Verify UI update
   - Test: Theme persists across page navigation
   - Test: Theme persists across logout/login

### User Story 2: Child Changes House Theme (P2)

**Dependencies**: User Story 1 complete

**Tasks**:

10. **Theme Change Validation** (15 min)
    - Implement optimistic UI update for theme switching
    - Handle API errors gracefully (revert to previous theme on failure)
    - Add success notification when theme changes
    - Write integration test for theme changing flow

### User Story 3: Consistent Theme Across All UI Elements (P1)

**Dependencies**: User Story 1 tasks 5-6 complete

**Tasks**:

11. **Apply Theme to Existing Components** (30 min)
    - Audit existing components (buttons, cards, headers, modals)
    - Replace hardcoded colors with Tailwind theme variables
    - Test each component with all four house themes
    - Verify visual consistency across all pages

12. **Interactive State Theming** (20 min)
    - Define hover, active, focus, disabled states for each theme
    - Update Tailwind config with state color variants
    - Apply to all interactive elements (buttons, links, inputs)
    - Test keyboard navigation and focus states

13. **Accessibility Validation** (20 min)
    - Run axe-core accessibility tests on all themes
    - Verify WCAG AA contrast for text on backgrounds
    - Test with screen reader (VoiceOver/NVDA)
    - Fix any contrast or accessibility issues found

### User Story 4: House Theme Visual Identity (P2)

**Dependencies**: User Story 3 complete

**Tasks**:

14. **House Emblems Integration** (Optional, 25 min)
    - Add house emblem SVGs to `public/themes/`
    - Display emblem in house selector preview
    - Display subtle emblem watermark on child dashboard (optional)
    - Ensure emblems don't violate copyright (use public domain or create custom)

## Task Summary

**Total Foundational Tasks**: 4 (100 minutes / ~1.7 hours)
**Total User Story 1 Tasks**: 5 (120 minutes / 2 hours)
**Total User Story 2 Tasks**: 1 (15 minutes)
**Total User Story 3 Tasks**: 3 (70 minutes / ~1.2 hours)
**Total User Story 4 Tasks**: 1 (25 minutes)

**Grand Total**: 14 tasks, ~330 minutes (~5.5 hours)

Each task is scoped to 15-30 minutes as requested, with clear dependencies and deliverables.

## Next Steps

1. ✅ Specification created (`/speckit.specify`)
2. ✅ Specification validated (`/speckit.clarify`)
3. ✅ Implementation plan created (`/speckit.plan`) - **YOU ARE HERE**
4. ⬜ Generate task breakdown (`/speckit.tasks`)
5. ⬜ Begin implementation (foundational tasks first, then user stories by priority)
6. ⬜ Run feature validation checklist (`/speckit.checklist`)
