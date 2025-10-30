# Tasks: House Theme Selector

**Input**: Design documents from `/specs/002-house-theme-selector/`
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/ ✅

**Tests**: Contract tests and integration tests included as specified in plan.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and database schema setup

- [ ] T001 Create Prisma migration adding HouseTheme enum and selectedTheme field to User model in prisma/schema.prisma
- [ ] T002 Run Prisma migration on development database: `npx prisma migrate dev --name add_user_selected_theme`
- [ ] T003 Verify schema changes in Prisma Studio: HouseTheme enum exists with 5 values and User.selectedTheme field has default NONE

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 [P] Create theme configuration constants in lib/themes/theme-config.ts with HOUSE_THEMES defining colors for all 4 houses plus default
- [ ] T005 [P] Extend tailwind.config.js to support CSS custom properties for primary, secondary, theme-text, and theme-bg colors
- [ ] T006 [P] Add CSS variable definitions to app/globals.css for all 5 themes using data-theme attribute selectors
- [ ] T007 [P] Implement GET /api/themes route handler in app/api/themes/route.ts with auth validation and role checks
- [ ] T008 [P] Implement POST /api/themes route handler in app/api/themes/route.ts with validation and database updates
- [ ] T009 Write contract tests for GET /api/themes in tests/contract/theme-api.test.ts (5 test cases from GET-user-theme.md)
- [ ] T010 Write contract tests for POST /api/themes in tests/contract/theme-api.test.ts (7 test cases from POST-user-theme.md)
- [ ] T011 [P] Extend NextAuth session callback in app/api/auth/[...nextauth]/route.ts to include selectedTheme field
- [ ] T012 [P] Create TypeScript type definitions in types/next-auth.d.ts extending Session interface with selectedTheme

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Child Selects and Views House Theme (Priority: P1) 🎯 MVP

**Goal**: Child user can select a house theme from selector and see it applied immediately with persistence across sessions

**Independent Test**: Login as child, open house selector, click Gryffindor, verify UI displays red/gold colors. Log out and back in to verify theme persists.

### Implementation for User Story 1

- [ ] T013 [P] [US1] Create ThemeContext and ThemeProvider in lib/themes/theme-context.tsx with useState for theme and useEffect to sync data-theme attribute
- [ ] T014 [P] [US1] Create apply-theme.ts utility in lib/themes/ to set CSS variables and data-theme attribute on document root
- [ ] T015 [P] [US1] Create HouseSelector component in components/HouseSelector.tsx displaying 4 house options with click handlers
- [ ] T016 [US1] Update child layout in app/(child)/layout.tsx to load user theme server-side and wrap with ThemeProvider
- [ ] T017 [US1] Add house selector trigger button/icon to app header for accessing theme selector from any page
- [ ] T018 [US1] Implement client-side theme switching logic in HouseSelector calling POST /api/themes and updating context
- [ ] T019 [US1] Add visual indicator in HouseSelector showing currently selected theme
- [ ] T020 [US1] Test complete theme selection flow: login → select house → verify UI → logout → login → verify persistence

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Child Changes House Theme (Priority: P2)

**Goal**: Child user can change their previously selected house theme to a different house with immediate UI update

**Independent Test**: Login with existing theme, change to different house, verify UI updates immediately and new selection persists

### Implementation for User Story 2

- [ ] T021 [US2] Implement optimistic UI update in HouseSelector component to apply theme immediately before API call completes
- [ ] T022 [US2] Add error handling to HouseSelector to revert to previous theme if API call fails
- [ ] T023 [US2] Add success notification/feedback when theme change completes successfully
- [ ] T024 [US2] Write integration test in tests/integration/theme-changing.spec.ts for changing between multiple themes

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Consistent Theme Across All UI Elements (Priority: P1) 🎯 MVP

**Goal**: House themes apply consistently to all UI elements including headers, buttons, cards, backgrounds, and interactive states

**Independent Test**: Select a house theme and systematically review all pages (dashboard, tasks, leaderboard) verifying consistent theme application

### Implementation for User Story 3

- [ ] T025 [P] [US3] Audit existing components in components/ and app/ to identify all hardcoded color references
- [ ] T026 [US3] Replace hardcoded colors with Tailwind theme variables (bg-primary, text-theme-text, etc.) in header components
- [ ] T027 [US3] Replace hardcoded colors with Tailwind theme variables in button components
- [ ] T028 [US3] Replace hardcoded colors with Tailwind theme variables in card components
- [ ] T029 [US3] Replace hardcoded colors with Tailwind theme variables in dashboard page components
- [ ] T030 [P] [US3] Define hover, active, focus, disabled state colors in tailwind.config.js for all themes
- [ ] T031 [US3] Apply interactive state styling to all buttons and links using theme-appropriate color variations
- [ ] T032 [US3] Apply interactive state styling to all form inputs and interactive elements
- [ ] T033 [P] [US3] Install and configure contrast-ratio npm package for automated contrast testing
- [ ] T034 [US3] Write unit tests in tests/unit/theme-config.test.ts validating WCAG AA contrast ratios (4.5:1) for all themes
- [ ] T035 [US3] Install and configure axe-playwright for accessibility testing in integration tests
- [ ] T036 [US3] Write accessibility tests in tests/integration/theme-accessibility.spec.ts for all 4 house themes
- [ ] T037 [US3] Fix any contrast or accessibility issues identified by automated tests

**Checkpoint**: All user stories should now be independently functional with complete theming

---

## Phase 6: User Story 4 - House Theme Visual Identity (Priority: P2)

**Goal**: Each house theme has distinct visual identity with house-specific colors and optional emblems

**Independent Test**: Cycle through all 4 houses verifying each has distinct recognizable visual characteristics (Gryffindor red/gold, Hufflepuff yellow/black, Ravenclaw blue/bronze, Slytherin green/silver)

### Implementation for User Story 4

- [ ] T038 [P] [US4] Create or source house emblem SVG files (gryffindor.svg, hufflepuff.svg, ravenclaw.svg, slytherin.svg) and add to public/themes/
- [ ] T039 [US4] Update HOUSE_THEMES configuration in lib/themes/theme-config.ts to include emblem paths
- [ ] T040 [US4] Display house emblems in HouseSelector component as visual preview for each house option
- [ ] T041 [US4] (Optional) Add subtle emblem watermark to child dashboard background when theme is active
- [ ] T042 [US4] Verify all house emblems are public domain or custom-created to avoid copyright violations

**Checkpoint**: Visual identity complete - all user stories delivered

---

## Phase 7: Integration Testing & Polish

**Purpose**: End-to-end testing and cross-cutting improvements

- [ ] T043 [P] Write Playwright integration test in tests/integration/theme-selection.spec.ts for complete selection flow
- [ ] T044 [P] Write Playwright integration test in tests/integration/theme-persistence.spec.ts for theme persistence across logout/login
- [ ] T045 [P] Write unit tests in tests/unit/apply-theme.test.ts for theme application logic
- [ ] T046 Test theme selector accessibility with keyboard navigation (Tab, Enter, Escape)
- [ ] T047 Test theme selector on mobile viewports and touch interactions
- [ ] T048 Run all contract tests and verify 100% pass rate: `npm test tests/contract/`
- [ ] T049 Run all integration tests and verify 100% pass rate: `npx playwright test`
- [ ] T050 Run quickstart.md validation following developer and user guides
- [ ] T051 Performance test: verify theme application loads in < 2 seconds, theme switching in < 100ms

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup (Phase 1) completion - BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational (Phase 2) completion
- **User Story 2 (Phase 4)**: Depends on User Story 1 (Phase 3) completion
- **User Story 3 (Phase 5)**: Depends on User Story 1 (Phase 3) completion (can run parallel with Phase 4)
- **User Story 4 (Phase 6)**: Depends on User Story 3 (Phase 5) completion
- **Integration & Polish (Phase 7)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: BLOCKING - Must complete before US2 (theme changing requires theme selection to exist)
- **User Story 2 (P2)**: Depends on US1 - Extends selection with changing capability
- **User Story 3 (P1)**: Depends on US1 - Can start after theme selection works, parallel with US2
- **User Story 4 (P2)**: Depends on US3 - Visual polish after consistent theming works

### Within Each User Story

**User Story 1**:
- T013, T014, T015 (Theme context, apply utility, HouseSelector component) can run in parallel [P]
- T016 (child layout) depends on T013 (ThemeProvider exists)
- T017, T018, T019 (selector integration) depend on T015 (HouseSelector component exists)
- T020 (testing) depends on all other US1 tasks

**User Story 2**:
- All tasks are sequential, building on HouseSelector from US1

**User Story 3**:
- T025 (audit) must complete first
- T026-T029 (replace colors) can run in parallel after T025
- T030 (define states) is independent [P]
- T031-T032 (apply states) depend on T030
- T033, T035 (install tools) can run in parallel [P]
- T034, T036 (write tests) depend on their respective tool installations
- T037 (fix issues) depends on T034, T036 completing

**User Story 4**:
- T038, T039 (create emblems, update config) can run in parallel [P]
- T040, T041, T042 (use emblems) depend on T038, T039

### Parallel Opportunities

**Phase 1 (Setup)**: Sequential (migration → run → verify)

**Phase 2 (Foundational)**:
- T004, T005, T006 (config files) can run in parallel [P]
- T007, T008 (API routes) can run in parallel [P]
- T009, T010 (tests) are sequential (depends on T007, T008)
- T011, T012 (NextAuth extensions) can run in parallel [P]

**Phase 3 (US1)**:
- T013, T014, T015 can launch together [P]

**Phase 5 (US3)**:
- T026, T027, T028, T029 (component updates) can launch together [P]
- T033, T035 (tool installations) can launch together [P]

**Phase 7 (Integration)**:
- T043, T044, T045 (test files) can launch together [P]

---

## Parallel Example: User Story 1

```bash
# Launch theme infrastructure together:
Task T013: "Create ThemeContext and ThemeProvider in lib/themes/theme-context.tsx"
Task T014: "Create apply-theme.ts utility in lib/themes/"
Task T015: "Create HouseSelector component in components/HouseSelector.tsx"
```

---

## Implementation Strategy

### MVP First (User Stories 1 + 3 Only - Both P1)

This delivers the core value: theme selection with consistent application

1. Complete Phase 1: Setup (database migration)
2. Complete Phase 2: Foundational (API routes, config, auth)
3. Complete Phase 3: User Story 1 (selection & persistence)
4. Complete Phase 5: User Story 3 (consistent theming)
5. **STOP and VALIDATE**: Test theme selection and consistent application
6. Deploy/demo MVP

**MVP Scope**: Child can select a house theme, see it applied consistently everywhere, and it persists across sessions.

### Incremental Delivery (Full Feature)

After MVP, add enhancements:

1. MVP (US1 + US3) → Foundation + Selection + Consistency
2. Add User Story 2 → Theme changing capability
3. Add User Story 4 → Visual identity with emblems
4. Complete Phase 7 → Full integration testing and polish
5. Each increment adds value without breaking previous functionality

### Parallel Team Strategy

With multiple developers:

1. **Team completes Phase 1 + Phase 2 together** (foundation)
2. Once foundational complete:
   - **Developer A**: User Story 1 (T013-T020)
   - **Developer B**: User Story 3 (T025-T037) - can start after US1 has basic theme selection
   - **Developer C**: Foundational test writing (T009-T010)
3. After US1 + US3 complete:
   - **Developer A**: User Story 2 (T021-T024)
   - **Developer B**: User Story 4 (T038-T042)
4. **Team completes Phase 7 together** (integration testing)

---

## Task Summary

**Total Tasks**: 51

### By Phase:
- Phase 1 (Setup): 3 tasks (~25 min)
- Phase 2 (Foundational): 9 tasks (~135 min)
- Phase 3 (User Story 1 - P1): 8 tasks (~140 min)
- Phase 4 (User Story 2 - P2): 4 tasks (~40 min)
- Phase 5 (User Story 3 - P1): 13 tasks (~180 min)
- Phase 6 (User Story 4 - P2): 5 tasks (~60 min)
- Phase 7 (Integration & Polish): 9 tasks (~120 min)

**Total Estimated Time**: ~700 minutes (~11.7 hours)

### By User Story:
- **US1 (P1)**: 8 tasks - Core theme selection and persistence
- **US2 (P2)**: 4 tasks - Theme changing capability
- **US3 (P1)**: 13 tasks - Consistent theming across all UI
- **US4 (P2)**: 5 tasks - Visual identity with emblems

### Parallel Opportunities Identified:
- **18 tasks** marked with [P] can run in parallel with others in their phase
- **User Stories 2 and 3** can proceed in parallel after US1 completes (if staffing allows)

### MVP Scope:
- **Phase 1 + Phase 2 + Phase 3 + Phase 5** = 33 tasks (~480 minutes / ~8 hours)
- Delivers P1 stories (selection + consistency) for immediate value

---

## Notes

- [P] tasks = different files, no dependencies within their phase
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Tests should be written and verified to pass/fail appropriately
- Commit after each task or logical group of tasks
- Stop at any checkpoint to validate story independently
- Contract tests follow specifications in contracts/GET-user-theme.md and contracts/POST-user-theme.md
- Integration tests follow patterns in quickstart.md
- Accessibility tests must verify WCAG AA compliance (4.5:1 contrast ratio)
