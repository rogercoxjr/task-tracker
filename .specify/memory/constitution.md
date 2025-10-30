<!--
SYNC IMPACT REPORT - Constitution Update

Version Change: [None - Initial Creation] → 1.0.0
Modified Principles: N/A (initial version)
Added Sections: All (initial constitution creation)
Removed Sections: N/A

Templates Status:
✅ plan-template.md - UPDATED: Constitution Check section now includes specific validation gates for all 5 core principles
✅ spec-template.md - Reviewed: Aligns with Principle I (Specification-First) and Principle II (Incremental Delivery) requirements
✅ tasks-template.md - Reviewed: Aligns with Principle III (Test-First), Principle IV (Clear Structure), and Principle V (Quality Gates)
✅ checklist-template.md - Reviewed: Generic template, no changes needed
✅ agent-file-template.md - Reviewed: Generic template, no changes needed

Command Files (in .claude/commands/):
✅ All speckit.*.md commands reviewed: No constitution-specific references requiring updates

Follow-up TODOs: None
-->

# Cox House Cup Constitution

## Core Principles

### I. Specification-First Development

Every feature MUST begin with a complete specification document before any implementation work starts.

**Non-Negotiable Rules**:
- All features require a spec.md defining user scenarios with Given/When/Then acceptance criteria
- Specifications MUST include prioritized user stories (P1, P2, P3, etc.) where each story is independently testable
- Implementation planning (plan.md) cannot begin until the specification is reviewed and approved
- Requirements MUST be clearly marked if they need clarification (using `NEEDS CLARIFICATION:` tags)

**Rationale**: Specification-first ensures we build the right thing before we build the thing right. It prevents wasted implementation effort on unclear or incorrect requirements.

### II. Incremental User Story Delivery

Features MUST be decomposed into independently deliverable user stories that can be implemented, tested, and deployed separately.

**Non-Negotiable Rules**:
- Each user story MUST be implementable and testable independently of other stories
- User stories MUST be prioritized (P1 = critical MVP, P2 = important, P3+ = enhancement)
- Tasks MUST be organized by user story to enable parallel development
- Foundational infrastructure tasks MUST be completed before any user story implementation begins
- At any checkpoint, the system MUST be in a demonstrable, working state

**Rationale**: Incremental delivery enables early feedback, reduces integration risk, allows parallel development, and ensures we can ship value incrementally rather than big-bang releases.

### III. Test-First Discipline (NON-NEGOTIABLE)

Tests MUST be written before implementation code and MUST fail before the implementation is written.

**Non-Negotiable Rules**:
- Follow strict Red-Green-Refactor cycle: Write failing test → Implement minimal code to pass → Refactor
- Contract tests MUST verify API/interface contracts before endpoint implementation
- Integration tests MUST verify user journeys before service integration
- Tests are NOT optional—if a feature spec includes testing requirements, they MUST be completed
- All test tasks MUST be marked with `[P]` where applicable to enable parallel test development

**Rationale**: Test-first ensures we have clear acceptance criteria, prevents defects, enables confident refactoring, and serves as executable documentation.

### IV. Clear Project Structure

Project structure MUST match the implementation plan and support the chosen project type (single/web/mobile).

**Non-Negotiable Rules**:
- Single projects: `src/` and `tests/` at repository root
- Web applications: `backend/src/`, `frontend/src/` separation
- Mobile applications: `api/src/`, `ios/src/` or `android/src/` separation
- Test organization: `tests/contract/`, `tests/integration/`, `tests/unit/` directories
- Each feature gets its own spec directory: `specs/###-feature-name/` with plan.md, spec.md, and tasks.md
- File paths in task descriptions MUST be exact and unambiguous

**Rationale**: Consistent structure reduces cognitive load, enables automation, supports parallel development, and makes projects immediately understandable to new contributors.

### V. Quality Gates and Validation

Every phase of development MUST pass validation gates before proceeding to the next phase.

**Non-Negotiable Rules**:
- Constitution Check MUST pass before Phase 0 research begins and be re-checked after Phase 1 design
- Foundational phase MUST be complete before any user story implementation can begin
- Each user story MUST be validated independently before moving to the next priority
- Complexity violations MUST be explicitly justified in the Complexity Tracking table
- Checklists MUST be run and passed before considering a feature complete

**Rationale**: Quality gates prevent technical debt accumulation, ensure architectural consistency, and catch issues early when they're cheapest to fix.

## Development Workflow

### Specification Phase

1. **Feature Request**: Create feature specification using `/speckit.specify` command
2. **Clarification**: Use `/speckit.clarify` to identify and resolve underspecified areas
3. **Approval**: Specification must be reviewed and approved before planning

### Planning Phase

1. **Implementation Planning**: Use `/speckit.plan` to generate technical design artifacts
2. **Task Breakdown**: Use `/speckit.tasks` to create dependency-ordered task list
3. **Constitution Validation**: Verify compliance with all core principles
4. **Complexity Justification**: Document any principle violations in Complexity Tracking table

### Implementation Phase

1. **Foundational Setup**: Complete all blocking infrastructure tasks
2. **User Story Iteration**: Implement stories in priority order (P1 → P2 → P3)
3. **Test-First**: Write failing tests before implementation for each task
4. **Checkpoints**: Validate each user story independently before proceeding
5. **Analysis**: Use `/speckit.analyze` to verify cross-artifact consistency

### Validation Phase

1. **Checklist Execution**: Run `/speckit.checklist` and verify all items pass
2. **Integration Testing**: Verify all user stories work together
3. **Documentation Review**: Ensure quickstart.md and other docs are accurate
4. **Final Approval**: Feature ready for merge and deployment

## Technical Standards

### Project-Specific Technology Stack

**Framework & Language**:
- Next.js 14 (App Router) with React Server Components
- TypeScript for all application code
- Tailwind CSS for styling

**Backend & Data**:
- Next.js API routes for backend logic
- Prisma ORM for database access
- PostgreSQL database (Docker container)
- NextAuth for JWT-based authentication

**Infrastructure**:
- Docker Compose for containerization (Unraid deployment)
- NodeMailer + SendGrid for production email / MailHog for development
- Nginx Proxy Manager for HTTPS reverse proxy

### Code Quality

- MUST follow TypeScript and React best practices
- MUST use TypeScript strict mode (no implicit any)
- MUST include error handling for all failure scenarios
- MUST include logging for debugging and observability
- MUST use Prisma schema for all database models
- SHOULD use ESLint and Prettier configurations

### Testing Standards

- Contract tests for all API routes and email notification endpoints
- Integration tests for all user flows (task creation, approval, completion, sprint management)
- Unit tests for complex business logic (point calculations, shared task splits, audit logging)
- Test user journeys for both Parent and Child roles
- Test coverage expectations defined per project in plan.md Technical Context

### Documentation Standards

- Every feature MUST have a quickstart.md demonstrating basic usage
- API contracts MUST be documented in `contracts/` directory
- Data models MUST align with Prisma schema and be documented in `data-model.md`
- Database schema MUST be maintained through Prisma migrations
- README.md MUST be updated when project structure or setup changes
- Docker Compose configuration MUST be documented for Unraid deployment

## Governance

### Amendment Process

1. **Proposal**: Document proposed amendment with rationale and impact analysis
2. **Review**: Evaluate impact on existing templates, commands, and features
3. **Approval**: Amendments require explicit approval before adoption
4. **Migration**: Create migration plan for existing features if breaking changes
5. **Version Update**: Follow semantic versioning for constitution updates

### Versioning Policy

Constitution version follows semantic versioning (MAJOR.MINOR.PATCH):

- **MAJOR**: Backward incompatible changes (principle removals, redefinitions that invalidate existing work)
- **MINOR**: Backward compatible additions (new principles, expanded guidance)
- **PATCH**: Clarifications, wording improvements, typo fixes

### Compliance Review

- All features MUST be reviewed for constitution compliance during planning
- Constitution Check section in plan.md MUST be completed
- Violations MUST be explicitly justified in Complexity Tracking table
- Repeated violations SHOULD trigger constitution amendment discussions

### Template Synchronization

- Constitution amendments MUST be propagated to all dependent templates
- Affected templates: plan-template.md, spec-template.md, tasks-template.md
- Command files MUST be reviewed for outdated references
- Sync Impact Report MUST document all affected files

### Authority

This constitution supersedes all other project practices and guidelines. When conflicts arise, constitution principles take precedence. Feature-specific guidance files may extend but not contradict these principles.

---

**Version**: 1.1.0 | **Ratified**: 2025-10-26 | **Last Amended**: 2025-10-29 | **Project**: Cox House Cup
