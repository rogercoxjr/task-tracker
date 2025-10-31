# Implementation Plan: Cox House Cup

**Branch**: `001-cox-house-cup` | **Date**: 2025-10-30 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/Users/rogercox/task-tracker/specs/001-cox-house-cup/spec.md`

## Summary

The Cox House Cup is a gamified family chore tracking system designed to motivate children to complete household tasks through sprint-based competitions, point rewards, and prize incentives. The system features a comprehensive task workflow (suggestion → approval → completion → inspection), email-based approval mechanisms with signed tokens, real-time leaderboard updates, and role-based access control separating parent and child capabilities. Built as a self-hosted Next.js 14 application with TypeScript, Prisma ORM, PostgreSQL database, and NextAuth authentication, deployed via Docker Compose on Unraid infrastructure.

**Technical Approach**: Full-stack Next.js 14 (App Router) with server-side rendering, API routes for backend logic, Prisma for type-safe database access, NextAuth for JWT-based authentication, NodeMailer + SendGrid for email notifications with signed action tokens, and cron-based sprint management. All data stored locally in PostgreSQL with no external dependencies except transactional email delivery.

## Technical Context

**Language/Version**: TypeScript 5.x
**Framework**: Next.js 14 (App Router with React Server Components)
**Primary Dependencies**:
- React 18 (UI framework)
- Prisma 5.x (ORM with PostgreSQL)
- NextAuth 5.x beta (authentication with Credentials provider)
- NodeMailer (email delivery)
- Tailwind CSS 3.x (styling)
- Vitest (unit testing)
- Playwright (E2E testing)

**Storage**: PostgreSQL 15 (relational database with ACID guarantees)
**Testing**:
- Vitest for unit tests (business logic, utilities)
- Playwright for E2E tests (user journeys)
- Prisma seeding for test data generation

**Target Platform**:
- Docker containers on Unraid server (self-hosted)
- Modern browsers (Chrome, Firefox, Safari, Edge - last 2 versions)
- Nginx Proxy Manager for HTTPS reverse proxy

**Project Type**: Web application (Next.js full-stack with API routes)

**Performance Goals**:
- Dashboard load: <2s on local network
- Leaderboard update: <2s after point award
- Email delivery: <1 minute from trigger
- API response time: <200ms p95 for standard CRUD operations
- Support 10 concurrent users with no degradation

**Constraints**:
- Self-hosted only (no cloud dependencies except SendGrid for email)
- Max 10 users (family size constraint)
- Photo uploads limited to 5 MB per image
- Sprint duration: 1-90 days
- Task titles: 100 chars max, descriptions: 500 chars max
- Must run entirely in Docker containers (reproducible deployment)

**Scale/Scope**:
- 10 users (2 parents, 3-8 children typical)
- ~100-500 tasks per sprint
- ~50 emails per day (notifications)
- Database size: <1 GB expected (10,000+ tasks archived)
- Single-household deployment (no multi-tenancy)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Verify compliance with `.specify/memory/constitution.md` core principles:

- [x] **Principle I - Specification-First**: Complete spec.md exists with prioritized user stories (P1: US1, US3, US5 | P2: US2, US4 | P3: US6)
- [x] **Principle II - Incremental Delivery**: Each user story is independently testable and deliverable (verified via acceptance scenarios in spec.md)
- [x] **Principle III - Test-First**: Testing strategy defined (Vitest for unit tests, Playwright for integration tests, Prisma seeding for test data - documented in research.md)
- [x] **Principle IV - Clear Structure**: Project type identified (web application - Next.js App Router structure with app/, prisma/, tests/ directories)
- [x] **Principle V - Quality Gates**: Validation checkpoints defined for each phase (see Phase Breakdown below)

**Complexity Violations**: None. All principles satisfied.

**Re-evaluation After Phase 1 Design**: All principles remain satisfied. Data model, API contracts, and quickstart documentation completed without introducing complexity violations.

## Project Structure

### Documentation (this feature)

```text
specs/001-cox-house-cup/
├── plan.md              # This file (/speckit.plan command output)
├── spec.md              # Feature specification (existing)
├── research.md          # Phase 0 output (existing, enhanced)
├── data-model.md        # Phase 1 output (NEW - entity definitions)
├── quickstart.md        # Phase 1 output (NEW - test scenarios)
├── contracts/           # Phase 1 output (NEW - API specifications)
│   ├── tasks-api.yaml       # Task management endpoints
│   ├── points-api.yaml      # Points and leaderboard endpoints
│   ├── sprints-api.yaml     # Sprint management endpoints
│   ├── email-api.yaml       # Email approval workflow endpoints
│   └── auth-api.yaml        # NextAuth authentication endpoints
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT YET CREATED)
```

### Source Code (repository root)

```text
# Next.js 14 App Router structure
app/
├── (auth)/                  # Authentication routes (grouped)
│   ├── login/
│   │   └── page.tsx         # Sign in page
│   └── layout.tsx           # Auth layout wrapper
├── (dashboard)/             # Authenticated routes (grouped)
│   ├── dashboard/
│   │   ├── page.tsx         # Main dashboard (role-aware)
│   │   └── loading.tsx      # Loading skeleton
│   ├── tasks/
│   │   ├── page.tsx         # Task list page
│   │   ├── [id]/
│   │   │   └── page.tsx     # Task detail page
│   │   └── new/
│   │       └── page.tsx     # Create task page
│   ├── leaderboard/
│   │   └── page.tsx         # Leaderboard page
│   ├── sprints/
│   │   ├── page.tsx         # Sprint management (parent-only)
│   │   └── [id]/
│   │       └── page.tsx     # Sprint detail
│   ├── points/
│   │   └── page.tsx         # Points history page
│   ├── audit/
│   │   └── page.tsx         # Audit logs (parent-only)
│   └── layout.tsx           # Dashboard layout (navigation)
├── api/
│   ├── auth/
│   │   └── [...nextauth]/
│   │       └── route.ts     # NextAuth configuration
│   ├── tasks/
│   │   ├── route.ts         # GET, POST /api/tasks
│   │   ├── [id]/
│   │   │   └── route.ts     # GET, PATCH, DELETE /api/tasks/[id]
│   │   └── [id]/logs/
│   │       └── route.ts     # GET /api/tasks/[id]/logs
│   ├── points/
│   │   ├── route.ts         # GET, POST /api/points
│   │   └── history/
│   │       └── route.ts     # GET /api/points/history
│   ├── leaderboard/
│   │   └── route.ts         # GET /api/leaderboard
│   ├── sprints/
│   │   ├── route.ts         # GET, POST /api/sprints
│   │   ├── [id]/
│   │   │   └── route.ts     # GET, PATCH, DELETE /api/sprints/[id]
│   │   └── active/
│   │       └── route.ts     # GET /api/sprints/active
│   ├── email/
│   │   ├── approve/
│   │   │   └── route.ts     # GET /api/email/approve
│   │   ├── reject/
│   │   │   └── route.ts     # GET /api/email/reject
│   │   └── test/
│   │       └── route.ts     # POST /api/email/test (dev only)
│   ├── cron/
│   │   └── check-sprints/
│   │       └── route.ts     # POST /api/cron/check-sprints
│   └── files/
│       └── [taskId]/
│           └── [filename]/
│               └── route.ts # GET /api/files/[taskId]/[filename]
├── layout.tsx               # Root layout (providers, fonts)
├── page.tsx                 # Landing page (redirects to dashboard)
└── globals.css              # Tailwind imports

src/
├── components/              # React components
│   ├── ui/                  # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   └── Spinner.tsx
│   ├── tasks/
│   │   ├── TaskCard.tsx
│   │   ├── TaskList.tsx
│   │   ├── TaskForm.tsx
│   │   └── TaskStatusBadge.tsx
│   ├── leaderboard/
│   │   ├── LeaderboardTable.tsx
│   │   └── SprintCountdown.tsx
│   ├── sprints/
│   │   ├── SprintCard.tsx
│   │   └── SprintForm.tsx
│   └── layout/
│       ├── Navigation.tsx
│       ├── Header.tsx
│       └── Footer.tsx
├── lib/                     # Business logic and utilities
│   ├── auth.ts              # NextAuth configuration and helpers
│   ├── prisma.ts            # Prisma client singleton
│   ├── email.ts             # Email sending logic (NodeMailer)
│   ├── tokens.ts            # JWT signing and verification
│   ├── validators.ts        # Input validation schemas (Zod)
│   └── utils.ts             # General utilities
├── services/                # Business logic layer
│   ├── taskService.ts       # Task CRUD and workflow logic
│   ├── pointsService.ts     # Points calculation and leaderboard
│   ├── sprintService.ts     # Sprint management logic
│   ├── notificationService.ts # Email notification logic
│   └── auditService.ts      # Logging and audit trail
├── types/                   # TypeScript type definitions
│   ├── prisma.ts            # Prisma-generated types (re-exports)
│   ├── api.ts               # API request/response types
│   └── next-auth.d.ts       # NextAuth type extensions
└── middleware.ts            # Next.js middleware (auth guards)

prisma/
├── schema.prisma            # Database schema definition
├── migrations/              # Prisma migration history
│   └── <timestamp>_init/
│       └── migration.sql
└── seed.ts                  # Database seeding script

tests/
├── unit/                    # Vitest unit tests
│   ├── services/
│   │   ├── taskService.test.ts
│   │   ├── pointsService.test.ts
│   │   └── sprintService.test.ts
│   ├── lib/
│   │   ├── tokens.test.ts
│   │   └── validators.test.ts
│   └── utils/
│       └── utils.test.ts
├── integration/             # Vitest integration tests (API routes)
│   ├── tasks-api.test.ts
│   ├── points-api.test.ts
│   ├── sprints-api.test.ts
│   └── email-api.test.ts
└── e2e/                     # Playwright E2E tests
    ├── auth.spec.ts
    ├── task-lifecycle.spec.ts
    ├── leaderboard.spec.ts
    ├── sprint-management.spec.ts
    └── email-approvals.spec.ts

public/
├── images/                  # Static images
│   ├── logo.png
│   └── default-prize.png
└── uploads/                 # User-uploaded files (mounted Docker volume)
    └── task-photos/

.github/
└── workflows/
    └── ci.yml               # GitHub Actions (tests, linting)

docker/
├── Dockerfile               # Multi-stage build for Next.js app
├── docker-compose.yml       # Development environment
└── docker-compose.prod.yml  # Production environment (Unraid)

# Root configuration files
.env.example                 # Environment variable template
.env.local                   # Local development secrets (gitignored)
.eslintrc.json               # ESLint configuration
.prettierrc                  # Prettier configuration
next.config.js               # Next.js configuration
tailwind.config.ts           # Tailwind CSS configuration
tsconfig.json                # TypeScript configuration
vitest.config.ts             # Vitest configuration
playwright.config.ts         # Playwright configuration
package.json                 # NPM dependencies and scripts
README.md                    # Project documentation
```

**Structure Decision**: Web application structure selected because this is a full-stack Next.js application with both frontend (React components) and backend (API routes, database) in a single codebase. The Next.js App Router convention is followed with `app/` directory for routes, `src/` for business logic and components, `prisma/` for database schema, and `tests/` for test organization. Docker containerization separates the application from infrastructure dependencies.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations. This table is intentionally empty.

## Phase Breakdown

### Phase 0: Research & Outline (COMPLETED)

**Objective**: Resolve all technical unknowns and establish technology decisions before design begins.

**Status**: ✅ COMPLETED (see [research.md](./research.md))

**Deliverables**:
- [x] Authentication strategy: NextAuth v5 with Credentials provider + JWT sessions
- [x] Email notification system: NodeMailer + SendGrid (production) / MailHog (development) with signed JWT action tokens
- [x] Database schema approach: Prisma ORM with PostgreSQL 15
- [x] File upload strategy: Local filesystem storage with validation (max 5MB)
- [x] Sprint management approach: Cron-based polling (node-cron or Next.js Edge Runtime)
- [x] Container deployment strategy: Docker Compose with separate app, PostgreSQL, and MailHog containers
- [x] Testing strategy: Vitest (unit), Playwright (E2E), Prisma seeding (test data)

**Key Decisions**:
- No external dependencies except SendGrid for production email (self-hosted constraint)
- JWT sessions for stateless authentication (suitable for 10-user scale)
- Local file storage for photos (no S3/cloud storage needed at this scale)
- Cron-based sprint activation/completion (simpler than event-driven architecture)

---

### Phase 1: Design & Contracts (COMPLETED)

**Objective**: Define data models, API contracts, and test scenarios before implementation.

**Status**: ✅ COMPLETED

**Deliverables**:
- [x] **data-model.md**: Complete entity definitions with validation rules, state transitions, and Prisma schema example
  - Entities: User, Task, Sprint, TaskLog, PointsLog, Notification
  - Relationships and foreign key constraints documented
  - Database indexes for performance optimization
  - Migration strategy defined

- [x] **contracts/** directory: OpenAPI 3.0 specifications for all API endpoints
  - [x] `tasks-api.yaml`: Task management (CRUD, status transitions, audit logs)
  - [x] `points-api.yaml`: Points management and leaderboard
  - [x] `sprints-api.yaml`: Sprint lifecycle management
  - [x] `email-api.yaml`: Email approval workflow with signed tokens
  - [x] `auth-api.yaml`: NextAuth authentication endpoints

- [x] **quickstart.md**: Comprehensive manual testing guide
  - Test scenarios for all 6 user stories
  - Edge case testing procedures
  - Database seed script requirements
  - Troubleshooting guide

**Validation Gate**: ✅ All NEEDS CLARIFICATION items resolved. Constitution principles satisfied.

---

### Phase 2: Foundational Infrastructure (BLOCKING)

**Objective**: Set up project infrastructure, database, authentication, and deployment before any user story implementation.

**Status**: ⏳ NOT STARTED (blocking all user stories)

**Tasks** (see `/speckit.tasks` command output for detailed task list):
1. Initialize Next.js 14 project with TypeScript and Tailwind CSS
2. Configure Prisma with PostgreSQL schema
3. Implement Prisma migrations and seed script
4. Configure NextAuth with Credentials provider
5. Implement authentication middleware and RBAC guards
6. Set up Docker Compose with app, PostgreSQL, and MailHog containers
7. Configure NodeMailer with SendGrid (production) and MailHog (development)
8. Implement JWT token signing and verification utilities
9. Set up Vitest and Playwright test environments
10. Create base UI components (Button, Card, Input, Modal, Spinner)
11. Implement navigation layout and role-based routing
12. Configure ESLint, Prettier, and TypeScript strict mode

**Validation Gate**:
- All dependencies installed and building successfully
- Database migrations run without errors
- Authentication flow works (login → session → logout)
- Docker containers start and communicate correctly
- Test frameworks execute sample tests

---

### Phase 3: User Story Implementation (PARALLEL)

**Objective**: Implement user stories incrementally in priority order (P1 → P2 → P3).

**Status**: ⏳ NOT STARTED (waiting for Phase 2 completion)

**Priority 1 Stories** (Critical MVP - implement first):

#### User Story 1: Child Suggests and Completes Tasks (P1)
**Dependencies**: Phase 2 (foundational infrastructure)
**Estimated Effort**: 5 days
**Test-First Approach**:
1. Write contract tests for task API endpoints
2. Write integration tests for task lifecycle workflow
3. Write E2E test for full user journey (suggest → approve → claim → complete → inspect)
4. Implement task service logic (TDD: red → green → refactor)
5. Implement API routes
6. Implement UI components (TaskForm, TaskList, TaskCard)
7. Implement email notifications (suggestion, approval, completion)

**Validation Gate**: All acceptance scenarios pass, tests green, email notifications delivered

#### User Story 3: Sprint-Based Competition and Leaderboard (P1)
**Dependencies**: User Story 1 (requires tasks and points)
**Estimated Effort**: 3 days
**Test-First Approach**:
1. Write contract tests for sprint API endpoints
2. Write integration tests for leaderboard calculation
3. Write E2E test for sprint lifecycle (create → activate → complete → winner)
4. Implement sprint service logic
5. Implement cron job for sprint activation/completion
6. Implement leaderboard calculation and caching
7. Implement sprint UI components (SprintCard, SprintCountdown, LeaderboardTable)

**Validation Gate**: Sprint lifecycle automated, leaderboard updates <2s, winner determination accurate

#### User Story 5: User Authentication and Role Management (P1)
**Dependencies**: Phase 2 (foundational infrastructure)
**Estimated Effort**: 2 days (partially completed in Phase 2)
**Test-First Approach**:
1. Write integration tests for authentication endpoints
2. Write unit tests for RBAC middleware
3. Write E2E tests for login/logout flows
4. Implement custom sign-in page (NextAuth)
5. Implement RBAC guards for parent-only routes
6. Implement session persistence ("Remember Me")
7. Implement role-aware dashboard rendering

**Validation Gate**: RBAC enforced, children cannot access parent features, sessions persist correctly

---

**Priority 2 Stories** (Important - implement after P1):

#### User Story 2: Parent Creates and Manages Tasks (P2)
**Dependencies**: User Story 1 (extends task functionality)
**Estimated Effort**: 2 days
**Test-First Approach**:
1. Write contract tests for direct task creation
2. Write integration tests for shared task logic
3. Write E2E test for parent task creation flow
4. Extend task service for parent-initiated tasks
5. Implement shared task point splitting logic
6. Implement parent task creation UI

**Validation Gate**: Parents can create tasks directly, shared tasks split points correctly

#### User Story 4: Email-Based Approval Workflow (P2)
**Dependencies**: User Story 1 (extends email notifications)
**Estimated Effort**: 3 days
**Test-First Approach**:
1. Write contract tests for email action endpoints
2. Write integration tests for token validation
3. Write E2E test for email approval flow (no web login)
4. Implement signed JWT token generation
5. Implement email action endpoints (/api/email/approve, /api/email/reject)
6. Implement token validation and expiration logic
7. Implement idempotent action handling

**Validation Gate**: Parents can approve/reject from email without login, tokens expire after 7 days, duplicate clicks are idempotent

---

**Priority 3 Stories** (Enhancement - implement last):

#### User Story 6: Point History and Audit Logging (P3)
**Dependencies**: All P1 and P2 stories (audit logs generated throughout)
**Estimated Effort**: 2 days
**Test-First Approach**:
1. Write contract tests for audit log endpoints
2. Write integration tests for log querying and filtering
3. Write E2E test for audit log viewing
4. Implement audit log service (logging already happens in P1/P2)
5. Implement audit log UI (parent view, child view)
6. Implement filtering and search functionality

**Validation Gate**: All actions logged, parents can view complete history, children can view their own logs

---

### Phase 4: Integration & Polish

**Objective**: Ensure all user stories work together, fix bugs, optimize performance.

**Status**: ⏳ NOT STARTED (waiting for Phase 3 completion)

**Tasks**:
1. Run full E2E test suite across all user stories
2. Performance testing (leaderboard queries, concurrent users)
3. Cross-browser testing (Chrome, Firefox, Safari, Edge)
4. Accessibility audit (WCAG 2.1 AA compliance)
5. Error handling improvements (graceful failures)
6. Loading states and optimistic UI updates
7. Email template polish (styling, responsive design)
8. Documentation review (quickstart.md accuracy)

**Validation Gate**: All tests green, performance goals met, no critical bugs

---

### Phase 5: Deployment & Production Readiness

**Objective**: Deploy to Unraid production environment with monitoring and backups.

**Status**: ⏳ NOT STARTED (waiting for Phase 4 completion)

**Tasks**:
1. Create production Docker Compose configuration
2. Configure environment variables for production
3. Set up PostgreSQL persistent volumes
4. Configure Nginx Proxy Manager for HTTPS
5. Set up automated database backups (daily snapshots)
6. Configure SendGrid API key and email templates
7. Deploy to Unraid and verify functionality
8. Create runbook for common operations (backup/restore, logs, troubleshooting)
9. Set up monitoring and alerting (optional: Uptime Kuma)

**Validation Gate**: Application running on Unraid, HTTPS working, emails delivered via SendGrid, backups scheduled

---

## Dependencies

### External Services
- **SendGrid**: Production email delivery (transactional email API)
- **Nginx Proxy Manager**: HTTPS reverse proxy and domain routing

### Infrastructure
- **Docker & Docker Compose**: Container orchestration
- **PostgreSQL 15**: Database (Alpine image)
- **MailHog**: Development email testing (disabled in production)

### Build & Development
- **Node.js 20+**: Runtime environment
- **npm**: Package manager

### Critical Path
1. Phase 2 (Foundational Infrastructure) blocks all user stories
2. User Story 1 (P1) blocks User Story 2 (P2) and User Story 4 (P2)
3. User Story 1 (P1) blocks User Story 3 (P1) - leaderboard requires tasks
4. All P1 and P2 stories block User Story 6 (P3) - audit logs generated by earlier stories

---

## Testing Strategy

### Contract Tests (Test-First)
**Tool**: Vitest + Prisma (in-memory SQLite for speed)
**Scope**: API endpoint contracts, request/response validation
**Coverage Goal**: 100% of API routes

**Examples**:
- POST /api/tasks validates required fields (title, description)
- POST /api/tasks returns 401 if not authenticated
- PATCH /api/tasks/[id] rejects invalid status transitions
- GET /api/leaderboard returns sorted users by points

### Integration Tests (Test-First)
**Tool**: Vitest + Test Database (PostgreSQL)
**Scope**: Service layer business logic, database interactions
**Coverage Goal**: 90% of service functions

**Examples**:
- taskService.createTask() creates Task and TaskLog records atomically
- pointsService.awardPoints() updates User.currentSprintPoints and creates PointsLog
- sprintService.completeSpring() determines winner and sends notifications
- notificationService.sendEmail() generates signed JWT tokens correctly

### E2E Tests (Test-First)
**Tool**: Playwright
**Scope**: Full user journeys across all user stories
**Coverage Goal**: 100% of user stories

**Examples**:
- User Story 1: Child suggests task → parent approves → child claims → completes → parent inspects → points awarded
- User Story 3: Sprint created → countdown displayed → tasks completed → leaderboard updates → sprint ends → winner announced
- User Story 4: Email approval link clicked → token validated → task approved → child notified (no web login required)

### Unit Tests
**Tool**: Vitest
**Scope**: Utility functions, validators, token signing
**Coverage Goal**: 100% of lib/ directory

**Examples**:
- tokens.ts: signToken() and verifyToken() with valid/expired/tampered tokens
- validators.ts: validateTaskInput() with valid/invalid data
- utils.ts: Date formatting, string sanitization

### Test Data Strategy
**Tool**: Prisma seed script
**Approach**:
- Deterministic seed data for repeatable tests
- Separate seed for development (realistic data) vs testing (minimal data)
- Use factories for creating test entities (e.g., createTestUser(), createTestTask())

---

## Risk Mitigation

### Technical Risks

**Risk 1**: Email deliverability issues with SendGrid
- **Mitigation**: Use MailHog for development testing, verify SendGrid API key before production, implement email bounce handling
- **Fallback**: Fallback to web-based approvals if email fails

**Risk 2**: Concurrent task claim race conditions
- **Mitigation**: Use Prisma transactions with row-level locking, implement optimistic concurrency control
- **Test**: Automated test with 10 concurrent claims on same task

**Risk 3**: Cron job failures for sprint activation/completion
- **Mitigation**: Implement manual trigger endpoint for testing, log all cron executions, add health check endpoint
- **Monitoring**: Alert if cron job hasn't run in 25 hours

**Risk 4**: Docker volume data loss
- **Mitigation**: Automated daily backups to external storage, document restore procedure
- **Frequency**: Daily backups retained for 30 days

### Operational Risks

**Risk 1**: Parent forgets to create new sprint
- **Mitigation**: Email reminder 2 days before sprint ends, dashboard warning if no active sprint

**Risk 2**: Child disputes point award
- **Mitigation**: Complete audit logging, parent can view point history and adjust manually

**Risk 3**: Photo uploads fill disk space
- **Mitigation**: 5MB per-file limit enforced, implement optional photo cleanup after 90 days

---

## Success Metrics (from spec.md)

### Performance Metrics
- ✅ Dashboard loads in <2 seconds (SC-007)
- ✅ Leaderboard updates within 2 seconds of point award (SC-003)
- ✅ Email notifications delivered within 1 minute (SC-009)
- ✅ System supports 10 concurrent users (SC-010)

### Functional Metrics
- ✅ Parents approve/reject tasks from email without login 95% of the time (SC-001)
- ✅ Children complete task cycle in <5 minutes (SC-002)
- ✅ 70% of task suggestions approved within 24 hours (SC-004)
- ✅ Children log in 2+ times per week during active sprints (SC-005)
- ✅ 100% data persistence after container restarts (SC-006)
- ✅ Sprint creation in <3 minutes (SC-008)

### Qualitative Metrics
- ✅ Children report increased motivation to complete chores (SC-011)
- ✅ Parents report reduced time managing tasks (SC-012)
- ✅ Features usable without training or documentation (SC-013)

---

## Post-Implementation Tasks

### Documentation Updates
- Update README.md with setup instructions
- Document environment variables in .env.example
- Create deployment runbook for Unraid
- Update CLAUDE.md via `.specify/scripts/bash/update-agent-context.sh`

### Future Enhancements (Out of Scope for MVP)
- Mobile native apps (iOS/Android)
- Push notifications via browser Notification API
- Task categories and tags
- Advanced analytics and reporting
- Badge/achievement system
- Recurring task automation
- Real-time collaboration (WebSockets)

---

## Timeline Estimate

| Phase | Estimated Duration | Blocking Dependencies |
|-------|-------------------|----------------------|
| Phase 0: Research | COMPLETED | None |
| Phase 1: Design & Contracts | COMPLETED | Phase 0 |
| Phase 2: Foundational Infrastructure | 5 days | Phase 1 |
| Phase 3: User Story 1 (P1) | 5 days | Phase 2 |
| Phase 3: User Story 3 (P1) | 3 days | User Story 1 |
| Phase 3: User Story 5 (P1) | 2 days | Phase 2 (parallel with US1) |
| Phase 3: User Story 2 (P2) | 2 days | User Story 1 |
| Phase 3: User Story 4 (P2) | 3 days | User Story 1 |
| Phase 3: User Story 6 (P3) | 2 days | All P1/P2 stories |
| Phase 4: Integration & Polish | 3 days | All user stories |
| Phase 5: Deployment | 2 days | Phase 4 |
| **Total** | **27 days** | Sequential with some parallelization |

**Note**: Estimates assume single developer working full-time. Adjust based on team size and velocity.

---

## Next Steps

1. **Run `/speckit.tasks` command** to generate detailed task breakdown with dependencies
2. **Review plan.md** with stakeholders for approval
3. **Begin Phase 2** (Foundational Infrastructure) once approved
4. **Set up development environment** (Docker, PostgreSQL, MailHog)
5. **Create feature branch** `001-cox-house-cup` from `main`

---

**Status**: Implementation plan complete and ready for task generation via `/speckit.tasks` command
