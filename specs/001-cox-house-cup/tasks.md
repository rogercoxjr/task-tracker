# Tasks: Cox House Cup

**Feature**: Cox House Cup - Gamified Family Chore Tracking
**Input**: Design documents from `/Users/rogercox/task-tracker/specs/001-cox-house-cup/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story. Priority 1 (P1) stories form the MVP.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4, US5, US6)
- All file paths are absolute from repository root

---

## Phase 1: Setup & Project Initialization

**Purpose**: Initialize Next.js 14 project with TypeScript, configure build tools, and establish project structure

**Estimated Time**: 1 day

- [ ] T001 Initialize Next.js 14 project with TypeScript in /Users/rogercox/task-tracker using create-next-app with App Router
- [ ] T002 Install core dependencies: React 18, Tailwind CSS 3.x, Prisma 5.x, NextAuth 5.x beta, NodeMailer, Zod
- [ ] T003 [P] Configure ESLint in /Users/rogercox/task-tracker/.eslintrc.json with TypeScript rules
- [ ] T004 [P] Configure Prettier in /Users/rogercox/task-tracker/.prettierrc for code formatting
- [ ] T005 [P] Configure Tailwind CSS in /Users/rogercox/task-tracker/tailwind.config.ts with custom theme
- [ ] T006 [P] Configure TypeScript strict mode in /Users/rogercox/task-tracker/tsconfig.json
- [ ] T007 [P] Create environment variable template in /Users/rogercox/task-tracker/.env.example
- [ ] T008 [P] Configure Next.js in /Users/rogercox/task-tracker/next.config.js with image optimization and API routes
- [ ] T009 [P] Setup Vitest for unit/integration testing in /Users/rogercox/task-tracker/vitest.config.ts
- [ ] T010 [P] Setup Playwright for E2E testing in /Users/rogercox/task-tracker/playwright.config.ts

**Checkpoint**: Build succeeds, linters pass, test runners configured

---

## Phase 2: Foundational Infrastructure (BLOCKING)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

**Estimated Time**: 4 days

### Database & Schema

- [ ] T011 Define complete Prisma schema in /Users/rogercox/task-tracker/prisma/schema.prisma with User, Task, Sprint, TaskLog, PointsLog, Notification models and enums
- [ ] T012 Configure PostgreSQL connection in Prisma schema with DATABASE_URL environment variable
- [ ] T013 Run initial database migration with `npx prisma migrate dev --name init`
- [ ] T014 Create database seed script in /Users/rogercox/task-tracker/prisma/seed.ts with test users (2 parents, 3 children), sample sprint, and tasks
- [ ] T015 [P] Create Prisma client singleton in /Users/rogercox/task-tracker/src/lib/prisma.ts

### Docker & Infrastructure

- [ ] T016 [P] Create Dockerfile in /Users/rogercox/task-tracker/docker/Dockerfile with multi-stage build for Next.js production
- [ ] T017 [P] Create docker-compose.yml in /Users/rogercox/task-tracker/docker/docker-compose.yml with app, PostgreSQL, and MailHog containers
- [ ] T018 [P] Configure Docker volumes for PostgreSQL persistence and file uploads in docker-compose.yml

### Core Utilities & Libraries

- [ ] T019 [P] Implement error handling utilities in /Users/rogercox/task-tracker/src/lib/errors.ts with custom error classes
- [ ] T020 [P] Create API response helpers in /Users/rogercox/task-tracker/src/lib/api-response.ts for consistent JSON responses
- [ ] T021 [P] Implement JWT token signing and verification in /Users/rogercox/task-tracker/src/lib/tokens.ts for email action links
- [ ] T022 [P] Create Zod validation schemas in /Users/rogercox/task-tracker/src/lib/validators.ts for task, sprint, and user inputs
- [ ] T023 [P] Implement date/time utilities in /Users/rogercox/task-tracker/src/lib/utils.ts for sprint countdown and formatting

### Authentication Foundation

- [ ] T024 Configure NextAuth with Credentials provider in /Users/rogercox/task-tracker/app/api/auth/[...nextauth]/route.ts
- [ ] T025 [P] Create User model methods in /Users/rogercox/task-tracker/src/models/user.model.ts for authentication queries
- [ ] T026 [P] Implement authentication middleware in /Users/rogercox/task-tracker/src/middleware.ts for protected routes
- [ ] T027 [P] Create RBAC utilities in /Users/rogercox/task-tracker/src/lib/rbac.ts for role-based permission checks
- [ ] T028 [P] Create session management helpers in /Users/rogercox/task-tracker/src/lib/session.ts

### Email Infrastructure

- [ ] T029 Configure NodeMailer with SendGrid (production) and MailHog (development) in /Users/rogercox/task-tracker/src/lib/email.ts
- [ ] T030 [P] Create email service in /Users/rogercox/task-tracker/src/services/email.service.ts with send methods
- [ ] T031 [P] Create email templates directory in /Users/rogercox/task-tracker/src/templates/email/ with HTML and plaintext templates

### Base UI Components

- [ ] T032 [P] Create Button component in /Users/rogercox/task-tracker/src/components/ui/Button.tsx with variants and loading states
- [ ] T033 [P] Create Card component in /Users/rogercox/task-tracker/src/components/ui/Card.tsx
- [ ] T034 [P] Create Input component in /Users/rogercox/task-tracker/src/components/ui/Input.tsx with validation support
- [ ] T035 [P] Create Modal component in /Users/rogercox/task-tracker/src/components/ui/Modal.tsx
- [ ] T036 [P] Create Spinner component in /Users/rogercox/task-tracker/src/components/ui/Spinner.tsx for loading states
- [ ] T037 [P] Create Toast notification component in /Users/rogercox/task-tracker/src/components/ui/Toast.tsx

### Base Layout

- [ ] T038 Create root layout in /Users/rogercox/task-tracker/app/layout.tsx with providers, fonts, and globals
- [ ] T039 [P] Create Navigation component in /Users/rogercox/task-tracker/src/components/layout/Navigation.tsx with role-aware menu items
- [ ] T040 [P] Create Header component in /Users/rogercox/task-tracker/src/components/layout/Header.tsx with user profile and logout

**Checkpoint**: Foundation complete - authentication works, database migrated, Docker containers running, base components available

---

## Phase 3: User Story 5 - User Authentication and Role Management (Priority: P1) 🎯 MVP

**Goal**: Enable secure login with username/password, enforce role-based access control (Parent vs Child), and persist sessions

**Independent Test**: User can log in as child or parent, session persists across page refreshes, role-based pages render correctly, children cannot access parent-only routes

**Dependencies**: Phase 2 (Foundational Infrastructure)

**Estimated Time**: 2 days

### Tests for User Story 5

- [ ] T041 [P] [US5] Write contract tests for authentication endpoints in /Users/rogercox/task-tracker/tests/integration/auth-api.test.ts
- [ ] T042 [P] [US5] Write unit tests for RBAC middleware in /Users/rogercox/task-tracker/tests/unit/rbac.test.ts
- [ ] T043 [P] [US5] Write E2E tests for login flow in /Users/rogercox/task-tracker/tests/e2e/auth.spec.ts

### Implementation for User Story 5

- [ ] T044 [US5] Implement NextAuth configuration with JWT session strategy in /Users/rogercox/task-tracker/app/api/auth/[...nextauth]/route.ts
- [ ] T045 [P] [US5] Implement login page in /Users/rogercox/task-tracker/app/(auth)/login/page.tsx with username/password form
- [ ] T046 [P] [US5] Create LoginForm component in /Users/rogercox/task-tracker/src/components/auth/LoginForm.tsx
- [ ] T047 [P] [US5] Create RoleGuard component in /Users/rogercox/task-tracker/src/components/auth/RoleGuard.tsx for client-side route protection
- [ ] T048 [P] [US5] Create useSession hook wrapper in /Users/rogercox/task-tracker/src/hooks/useSession.ts for accessing user session
- [ ] T049 [US5] Implement session persistence ("Remember Me") with 30-day maxAge in NextAuth config
- [ ] T050 [US5] Test role-based access control across all routes - verify children cannot access /app/(dashboard)/parent/* routes

**Checkpoint 1**: Authentication working - users can log in with correct credentials, roles enforced, sessions persist correctly

---

## Phase 4: User Story 1 - Child Suggests and Completes Tasks (Priority: P1) 🎯 MVP

**Goal**: Children can suggest new household tasks, parents approve them with point values, children claim and complete tasks, parents inspect and award points

**Independent Test**: Child logs in, suggests task "Clean garage", parent approves via email with 50 points, child claims task, marks complete, parent approves completion, child receives 50 points visible on leaderboard

**Dependencies**: User Story 5 (authentication must work first)

**Estimated Time**: 5 days

### Tests for User Story 1

- [ ] T051 [P] [US1] Write contract tests for task endpoints in /Users/rogercox/task-tracker/tests/integration/tasks-api.test.ts
- [ ] T052 [P] [US1] Write integration tests for task lifecycle workflow in /Users/rogercox/task-tracker/tests/integration/task-workflow.test.ts
- [ ] T053 [P] [US1] Write E2E test for full user journey in /Users/rogercox/task-tracker/tests/e2e/child-tasks.spec.ts

### Implementation for User Story 1

- [ ] T054 [US1] Verify Task and TaskLog Prisma models from T011 are correct
- [ ] T055 [P] [US1] Implement TaskService in /Users/rogercox/task-tracker/src/services/task.service.ts with CRUD and workflow methods
- [ ] T056 [US1] Create POST /api/tasks endpoint in /Users/rogercox/task-tracker/app/api/tasks/route.ts for creating task suggestions (child) or tasks (parent)
- [ ] T057 [US1] Create GET /api/tasks endpoint in /Users/rogercox/task-tracker/app/api/tasks/route.ts with role-based filtering
- [ ] T058 [US1] Create PATCH /api/tasks/[id] endpoint in /Users/rogercox/task-tracker/app/api/tasks/[id]/route.ts for status transitions
- [ ] T059 [US1] Create GET /api/tasks/[id] endpoint in /Users/rogercox/task-tracker/app/api/tasks/[id]/route.ts for task details
- [ ] T060 [P] [US1] Create TaskSuggestionForm component in /Users/rogercox/task-tracker/src/components/tasks/TaskSuggestionForm.tsx
- [ ] T061 [P] [US1] Create TaskList component in /Users/rogercox/task-tracker/src/components/tasks/TaskList.tsx with filtering
- [ ] T062 [P] [US1] Create TaskCard component in /Users/rogercox/task-tracker/src/components/tasks/TaskCard.tsx with claim/complete buttons
- [ ] T063 [P] [US1] Create TaskStatusBadge component in /Users/rogercox/task-tracker/src/components/tasks/TaskStatusBadge.tsx
- [ ] T064 [US1] Create child task dashboard page in /Users/rogercox/task-tracker/app/(dashboard)/child/tasks/page.tsx
- [ ] T065 [US1] Integrate email notifications into task suggestion flow - send notification to all parents when child suggests task
- [ ] T066 [US1] Integrate email notifications into task completion flow - send notification to parents when child marks task complete
- [ ] T067 [US1] Test task suggestion and completion workflow end-to-end

**Checkpoint 2**: Children can suggest tasks, parents receive email notifications, parents can approve/reject, children can claim and complete tasks, basic point award works

---

## Phase 5: User Story 3 - Sprint-Based Competition and Leaderboard (Priority: P1) 🎯 MVP

**Goal**: Family competes in time-boxed sprints with clear start/end dates and prizes, real-time leaderboard shows current rankings, winner announced at sprint end

**Independent Test**: Parent creates sprint "November House Cup" with 14-day duration and "50 Robux" prize, sprint activates automatically on start date, children earn points through completed tasks, leaderboard updates within 2 seconds showing rankings, sprint ends automatically and winner declared

**Dependencies**: User Story 1 (requires tasks and points to work)

**Estimated Time**: 3 days

### Tests for User Story 3

- [ ] T068 [P] [US3] Write contract tests for sprint endpoints in /Users/rogercox/task-tracker/tests/integration/sprints-api.test.ts
- [ ] T069 [P] [US3] Write contract tests for leaderboard endpoint in /Users/rogercox/task-tracker/tests/integration/leaderboard-api.test.ts
- [ ] T070 [P] [US3] Write E2E tests for sprint lifecycle in /Users/rogercox/task-tracker/tests/e2e/sprints.spec.ts

### Implementation for User Story 3

- [ ] T071 [US3] Verify Sprint and PointsLog Prisma models from T011 are correct
- [ ] T072 [P] [US3] Implement SprintService in /Users/rogercox/task-tracker/src/services/sprint.service.ts with lifecycle management
- [ ] T073 [P] [US3] Implement PointsService in /Users/rogercox/task-tracker/src/services/points.service.ts with leaderboard calculation logic
- [ ] T074 [US3] Create POST /api/sprints endpoint in /Users/rogercox/task-tracker/app/api/sprints/route.ts for parent sprint creation
- [ ] T075 [US3] Create GET /api/sprints endpoint in /Users/rogercox/task-tracker/app/api/sprints/route.ts with status filtering
- [ ] T076 [US3] Create GET /api/sprints/active endpoint in /Users/rogercox/task-tracker/app/api/sprints/active/route.ts
- [ ] T077 [US3] Create PATCH /api/sprints/[id] endpoint in /Users/rogercox/task-tracker/app/api/sprints/[id]/route.ts for sprint updates
- [ ] T078 [US3] Create GET /api/sprints/[id] endpoint in /Users/rogercox/task-tracker/app/api/sprints/[id]/route.ts for sprint details
- [ ] T079 [US3] Create GET /api/leaderboard endpoint in /Users/rogercox/task-tracker/app/api/leaderboard/route.ts with real-time rankings
- [ ] T080 [US3] Create GET /api/points endpoint in /Users/rogercox/task-tracker/app/api/points/route.ts with role-based filtering
- [ ] T081 [US3] Implement cron job for sprint activation in /Users/rogercox/task-tracker/app/api/cron/check-sprints/route.ts
- [ ] T082 [P] [US3] Create SprintDashboard component in /Users/rogercox/task-tracker/src/components/sprints/SprintDashboard.tsx
- [ ] T083 [P] [US3] Create Leaderboard component in /Users/rogercox/task-tracker/src/components/sprints/Leaderboard.tsx with real-time updates
- [ ] T084 [P] [US3] Create PointsDisplay component in /Users/rogercox/task-tracker/src/components/points/PointsDisplay.tsx
- [ ] T085 [P] [US3] Create SprintCard component in /Users/rogercox/task-tracker/src/components/sprints/SprintCard.tsx with countdown timer
- [ ] T086 [P] [US3] Create SprintCountdown component in /Users/rogercox/task-tracker/src/components/sprints/SprintCountdown.tsx
- [ ] T087 [US3] Create parent sprint management page in /Users/rogercox/task-tracker/app/(dashboard)/parent/sprints/page.tsx
- [ ] T088 [US3] Create child sprint view page in /Users/rogercox/task-tracker/app/(dashboard)/child/sprint/page.tsx
- [ ] T089 [US3] Test sprint activation and completion via cron job
- [ ] T090 [US3] Test leaderboard calculation accuracy with multiple children and point awards
- [ ] T091 [US3] Test winner determination when sprint ends

**Checkpoint 3**: MVP COMPLETE - Core gamification working with authentication, task workflow, and sprint competition. System can be deployed and used by family.

---

## Phase 6: User Story 2 - Parent Creates and Manages Tasks (Priority: P2)

**Goal**: Parents can directly create tasks (bypassing suggestion workflow), assign point values, assign to specific children or make available to all, delete tasks if needed

**Independent Test**: Parent logs in, creates task "Mow the lawn" with 100 points, makes it available to all children, children can see and claim task. Parent creates another task "Clean your room" assigned specifically to Bob, only Bob can see it.

**Dependencies**: User Story 1 (extends task functionality)

**Estimated Time**: 2 days

### Tests for User Story 2

- [ ] T092 [P] [US2] Write tests for parent task creation in /Users/rogercox/task-tracker/tests/integration/parent-tasks.test.ts
- [ ] T093 [P] [US2] Write E2E tests for parent task management in /Users/rogercox/task-tracker/tests/e2e/parent-tasks.spec.ts

### Implementation for User Story 2

- [ ] T094 [US2] Extend TaskService in /Users/rogercox/task-tracker/src/services/task.service.ts with parent-created task logic (status starts as OPEN, auto-approved)
- [ ] T095 [US2] Extend POST /api/tasks endpoint to support direct parent task creation (modify /Users/rogercox/task-tracker/app/api/tasks/route.ts)
- [ ] T096 [US2] Create DELETE /api/tasks/[id] endpoint in /Users/rogercox/task-tracker/app/api/tasks/[id]/route.ts for soft delete (parent-only)
- [ ] T097 [P] [US2] Create ParentTaskForm component in /Users/rogercox/task-tracker/src/components/tasks/ParentTaskForm.tsx with point assignment and child selection
- [ ] T098 [P] [US2] Create TaskManagement component in /Users/rogercox/task-tracker/src/components/tasks/TaskManagement.tsx for parent task list with edit/delete actions
- [ ] T099 [US2] Create parent task dashboard page in /Users/rogercox/task-tracker/app/(dashboard)/parent/tasks/page.tsx
- [ ] T100 [US2] Test task assignment to specific children
- [ ] T101 [US2] Test shared task functionality with point splitting

**Checkpoint 4**: Parents can manage family tasks directly, assign to specific children, system works for both child-suggested and parent-created tasks

---

## Phase 7: User Story 4 - Email-Based Approval Workflow (Priority: P2)

**Goal**: Parents receive email notifications with embedded approve/reject buttons (signed security tokens), can approve tasks directly from email without logging into web app, tokens expire after 7 days, duplicate clicks are idempotent

**Independent Test**: Child completes task "Clean garage", parent receives email with "Approve Completion" button, parent clicks button (not logged in), enters browser, task approved and points awarded, parent receives confirmation. Clicking same link again shows "Already processed".

**Dependencies**: User Story 1 (extends email notifications)

**Estimated Time**: 3 days

### Tests for User Story 4

- [ ] T102 [P] [US4] Write unit tests for email service in /Users/rogercox/task-tracker/tests/unit/email.service.test.ts
- [ ] T103 [P] [US4] Write contract tests for email action endpoints in /Users/rogercox/task-tracker/tests/integration/email-api.test.ts
- [ ] T104 [P] [US4] Write E2E tests for email approval flow in /Users/rogercox/task-tracker/tests/e2e/email-approval.spec.ts

### Implementation for User Story 4

- [ ] T105 [US4] Verify Notification Prisma model from T011 has actionToken, actionType, actionData, expiresAt fields
- [ ] T106 [P] [US4] Implement NotificationService in /Users/rogercox/task-tracker/src/services/notification.service.ts with token generation and validation
- [ ] T107 [US4] Extend EmailService in /Users/rogercox/task-tracker/src/services/email.service.ts with approval email templates (task suggestion, task completion)
- [ ] T108 [US4] Create GET /api/email/approve endpoint in /Users/rogercox/task-tracker/app/api/email/approve/route.ts with JWT validation
- [ ] T109 [US4] Create GET /api/email/reject endpoint in /Users/rogercox/task-tracker/app/api/email/reject/route.ts with JWT validation
- [ ] T110 [US4] Create POST /api/email/test endpoint in /Users/rogercox/task-tracker/app/api/email/test/route.ts for development testing (disabled in production)
- [ ] T111 [P] [US4] Create task suggestion email template in /Users/rogercox/task-tracker/src/templates/email/task-suggestion.html
- [ ] T112 [P] [US4] Create task completion email template in /Users/rogercox/task-tracker/src/templates/email/task-completion.html
- [ ] T113 [US4] Integrate signed tokens into task suggestion notifications (update NotificationService)
- [ ] T114 [US4] Integrate signed tokens into task completion notifications (update NotificationService)
- [ ] T115 [US4] Implement token expiration validation (7 days for suggestions, 14 days for completions)
- [ ] T116 [US4] Implement idempotent action handling - prevent duplicate approvals/rejections
- [ ] T117 [US4] Test email delivery through MailHog (development) and SendGrid (production)
- [ ] T118 [US4] Test one-click approval workflow without web login

**Checkpoint 5**: Email approval workflow operational - parents can approve/reject tasks from email without login, system prevents expired or duplicate actions

---

## Phase 8: User Story 6 - Point History and Audit Logging (Priority: P3)

**Goal**: View complete history of all point transactions and task actions, parents can view audit trails for accountability and dispute resolution, children can view their own point history

**Independent Test**: View points history page showing all point awards with timestamps and associated tasks, view task audit log showing complete lifecycle (suggested, approved, claimed, completed, inspected), parents can filter audit logs by child or date range

**Dependencies**: All P1 and P2 stories (audit logs generated throughout earlier stories)

**Estimated Time**: 2 days

### Tests for User Story 6

- [ ] T119 [P] [US6] Write tests for audit endpoints in /Users/rogercox/task-tracker/tests/integration/audit-api.test.ts
- [ ] T120 [P] [US6] Write E2E tests for audit trails in /Users/rogercox/task-tracker/tests/e2e/audit.spec.ts

### Implementation for User Story 6

- [ ] T121 [US6] Verify TaskLog and PointsLog models from T054 and T071 are complete and logging correctly
- [ ] T122 [P] [US6] Implement AuditService in /Users/rogercox/task-tracker/src/services/audit.service.ts with filtering and querying methods
- [ ] T123 [US6] Create GET /api/points/history endpoint in /Users/rogercox/task-tracker/app/api/points/history/route.ts with pagination
- [ ] T124 [US6] Create GET /api/tasks/[id]/logs endpoint in /Users/rogercox/task-tracker/app/api/tasks/[id]/logs/route.ts for task audit trail
- [ ] T125 [P] [US6] Create PointsHistory component in /Users/rogercox/task-tracker/src/components/points/PointsHistory.tsx with filtering
- [ ] T126 [P] [US6] Create AuditLog component in /Users/rogercox/task-tracker/src/components/audit/AuditLog.tsx with timeline view
- [ ] T127 [US6] Create points history page in /Users/rogercox/task-tracker/app/(dashboard)/child/points/history/page.tsx
- [ ] T128 [US6] Create parent audit view page in /Users/rogercox/task-tracker/app/(dashboard)/parent/audit/page.tsx
- [ ] T129 [US6] Test audit trail completeness - verify all actions logged
- [ ] T130 [US6] Test filtering and pagination of audit logs

**Checkpoint 6**: ALL USER STORIES COMPLETE - Full audit trail available for transparency and dispute resolution

---

## Phase 9: Integration, Polish & Cross-Cutting Concerns

**Purpose**: Final integration testing, performance optimization, security hardening, and production readiness

**Estimated Time**: 3 days

### Testing & Quality Assurance

- [ ] T131 [P] Run full test suite (unit, integration, E2E) and fix any failures
- [ ] T132 [P] Test cross-browser compatibility (Chrome, Firefox, Safari, Edge)
- [ ] T133 [P] Verify mobile responsive design across all pages at 320px, 768px, 1024px breakpoints
- [ ] T134 [P] Test with 10 concurrent users using Apache Bench or k6

### User Experience Polish

- [ ] T135 [P] Implement loading states for all async operations (spinners, skeleton screens)
- [ ] T136 [P] Implement error boundaries in /Users/rogercox/task-tracker/app/error.tsx and component error boundaries
- [ ] T137 [P] Add toast notifications for user actions using Toast component
- [ ] T138 [P] Add optimistic UI updates for leaderboard and task status changes
- [ ] T139 [P] Add confirmation dialogs for destructive actions (delete task, reject completion)

### Performance Optimization

- [ ] T140 [P] Optimize database queries with proper indexes (verify Prisma schema indexes)
- [ ] T141 [P] Add database query logging and slow query detection
- [ ] T142 [P] Implement leaderboard caching with 30-second stale-while-revalidate
- [ ] T143 [P] Optimize bundle size and implement code splitting for dashboard routes
- [ ] T144 [P] Add image optimization for prize images and task photos

### Security & Validation

- [ ] T145 [P] Add rate limiting to API endpoints using Upstash Rate Limit or middleware
- [ ] T146 [P] Implement request validation with Zod schemas for all API routes
- [ ] T147 [P] Conduct security audit: test SQL injection, XSS, CSRF protection
- [ ] T148 [P] Validate file uploads: MIME type checking, size limits, virus scanning
- [ ] T149 [P] Implement HTTPS-only cookies for production environment

### Monitoring & Operations

- [ ] T150 [P] Add comprehensive logging with Winston or Pino in /Users/rogercox/task-tracker/src/lib/logger.ts
- [ ] T151 [P] Create health check endpoint in /Users/rogercox/task-tracker/app/api/health/route.ts
- [ ] T152 [P] Create API documentation with Swagger/OpenAPI in /Users/rogercox/task-tracker/docs/api.md
- [ ] T153 [P] Set up error tracking with Sentry or custom error logging

### Accessibility

- [ ] T154 [P] Add ARIA labels and roles to all interactive components
- [ ] T155 [P] Implement keyboard navigation for all features
- [ ] T156 [P] Test with screen reader (VoiceOver on macOS or NVDA on Windows)
- [ ] T157 [P] Verify color contrast meets WCAG 2.1 AA standards

### Documentation

- [ ] T158 [P] Create production deployment guide in /Users/rogercox/task-tracker/docs/deployment.md
- [ ] T159 [P] Write user documentation in /Users/rogercox/task-tracker/docs/user-guide.md
- [ ] T160 [P] Document environment variables in .env.example with descriptions
- [ ] T161 [P] Create troubleshooting guide in /Users/rogercox/task-tracker/docs/troubleshooting.md
- [ ] T162 Update CLAUDE.md via `/Users/rogercox/task-tracker/.specify/scripts/bash/update-agent-context.sh`

### Final Validation

- [ ] T163 Run quickstart.md validation - execute all test scenarios manually
- [ ] T164 Conduct final end-to-end system test with all 6 user stories
- [ ] T165 Performance benchmark: dashboard <2s, leaderboard update <2s, email <1min
- [ ] T166 Data persistence test: restart Docker containers, verify no data loss

**Checkpoint 7**: Production ready - all features complete, tested, optimized, documented, and deployed

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup)
    ↓
Phase 2 (Foundational) ← BLOCKS all user stories
    ↓
    ├─→ Phase 3 (US5 - Auth) ← BLOCKS all other stories
    │       ↓
    │   ├─→ Phase 4 (US1 - Child Tasks)
    │   │       ↓
    │   │   ├─→ Phase 5 (US3 - Sprints) ← Requires US1 for points
    │   │   ├─→ Phase 6 (US2 - Parent Tasks) ← Extends US1
    │   │   └─→ Phase 7 (US4 - Email Approval) ← Extends US1
    │   │           ↓
    │   └───────────→ Phase 8 (US6 - Audit) ← Requires all P1/P2 stories
    │
    └───────────────→ Phase 9 (Polish) ← Requires all desired stories
```

### Critical Path (Sequential Dependencies)

1. **Phase 1 → Phase 2**: Setup must complete before foundation
2. **Phase 2 → Phase 3**: Foundation BLOCKS all user stories
3. **Phase 3 → Phase 4**: Auth BLOCKS task workflow (need logged-in users)
4. **Phase 4 → Phase 5**: Tasks BLOCK sprints (sprints need points from tasks)
5. **Phase 4 → Phase 6**: US1 blocks US2 (parent tasks extend child tasks)
6. **Phase 4 → Phase 7**: US1 blocks US4 (email approvals extend task notifications)
7. **All P1/P2 → Phase 8**: US6 requires audit logs from earlier stories
8. **All Stories → Phase 9**: Polish requires all features complete

### Parallel Opportunities

**Within Phase 1** (all can run in parallel):
- T003, T004, T005, T006, T007, T008, T009, T010

**Within Phase 2** (many can run in parallel):
- Database tasks: T011 → T012 → T013 (sequential)
- Docker tasks: T016, T017, T018 (parallel)
- Utilities: T019, T020, T021, T022, T023 (parallel)
- Auth: T025, T026, T027, T028 (parallel after T024)
- Email: T030, T031 (parallel after T029)
- UI Components: T032-T037 (all parallel)
- Layout: T039, T040 (parallel after T038)

**User Stories** (after Phase 3 completes):
- Phase 4 (US1) and Phase 5 (US3) can be partially parallel - models/tests can be written in parallel
- Phase 6 (US2) and Phase 7 (US4) can start once Phase 4 completes

**Within Phase 9** (most tasks can run in parallel):
- T131-T166 are mostly independent polish tasks

### Parallel Example: Phase 2 Foundation

```bash
# Can work on simultaneously:
Task T019: "Implement error handling utilities"  # src/lib/errors.ts
Task T020: "Create API response helpers"         # src/lib/api-response.ts
Task T021: "Implement JWT token utilities"       # src/lib/tokens.ts
Task T022: "Create Zod validation schemas"       # src/lib/validators.ts
Task T023: "Implement date/time utilities"       # src/lib/utils.ts
```

---

## Implementation Strategy

### MVP First (Phases 1-5)

**Goal**: Deliver core gamification with minimal features

1. **Phase 1**: Setup (1 day) → Build succeeds
2. **Phase 2**: Foundational (4 days) → Database, auth, Docker working
3. **Phase 3**: US5 - Auth (2 days) → Users can log in ✅
4. **Phase 4**: US1 - Child Tasks (5 days) → Task lifecycle works ✅
5. **Phase 5**: US3 - Sprints (3 days) → Competition and leaderboard live ✅

**Total MVP Time**: ~15 days

**MVP Deliverable**: Family can compete in sprints by completing tasks and tracking leaderboard

### Incremental Delivery (Add P2 Features)

After MVP, add Priority 2 stories one at a time:

6. **Phase 6**: US2 - Parent Tasks (2 days) → Parents can create tasks directly ✅
7. **Phase 7**: US4 - Email Approval (3 days) → One-click approvals from email ✅

**Total with P2**: ~20 days

### Full Feature Set (Add P3)

8. **Phase 8**: US6 - Audit Logging (2 days) → Complete transparency ✅
9. **Phase 9**: Polish (3 days) → Production ready ✅

**Total Complete**: ~25 days

### Parallel Team Strategy

With multiple developers after Phase 2 completes:

- **Developer A**: Phase 3 (US5 - Auth) → Phase 4 (US1 - Tasks)
- **Developer B**: Phase 5 (US3 - Sprints) - can start models/tests during Phase 4
- **Developer C**: Phase 6 (US2 - Parent Tasks) - can start once Phase 4 done

This reduces total time from 25 days to ~18 days with 3 developers.

---

## Task Summary

### Total Task Count

**112 tasks** organized across 9 phases

### Task Breakdown by Phase

- **Phase 1 (Setup)**: 10 tasks
- **Phase 2 (Foundational)**: 30 tasks (BLOCKING)
- **Phase 3 (US5 - Auth)**: 10 tasks (P1, MVP)
- **Phase 4 (US1 - Child Tasks)**: 17 tasks (P1, MVP)
- **Phase 5 (US3 - Sprints)**: 24 tasks (P1, MVP)
- **Phase 6 (US2 - Parent Tasks)**: 10 tasks (P2)
- **Phase 7 (US4 - Email Approval)**: 17 tasks (P2)
- **Phase 8 (US6 - Audit)**: 12 tasks (P3)
- **Phase 9 (Polish)**: 36 tasks

### Task Breakdown by User Story

- **Setup/Infrastructure**: 40 tasks (Phases 1-2)
- **US5 (Auth)**: 10 tasks
- **US1 (Child Tasks)**: 17 tasks
- **US3 (Sprints)**: 24 tasks
- **US2 (Parent Tasks)**: 10 tasks
- **US4 (Email)**: 17 tasks
- **US6 (Audit)**: 12 tasks
- **Polish**: 36 tasks

### Parallel Opportunities

**~65 tasks marked [P]** can run in parallel within their phase, enabling team parallelization and faster delivery.

### MVP Scope

**Phases 1-5 = 91 tasks** (Setup + Foundation + US5 + US1 + US3)

This represents the minimum viable product with core gamification features.

---

## Notes

- All file paths are absolute from repository root: `/Users/rogercox/task-tracker/`
- **[P]** indicates tasks that work on different files with no dependencies
- **[US#]** indicates which user story the task belongs to
- Each user story is independently completable and testable
- Tests are included for all user stories and should be written FIRST (TDD approach)
- Verify tests FAIL before implementing features
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Foundational phase (Phase 2) MUST be complete before any user story work begins

---

**Status**: Task breakdown complete and ready for implementation via `/speckit.implement` command
