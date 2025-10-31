# Research & Technical Decisions: Cox House Cup

**Feature**: Cox House Cup - Gamified Family Chore Tracking
**Date**: 2025-10-30
**Branch**: `001-cox-house-cup`

## Research Areas

### 1. Authentication & Authorization

**Decision**: NextAuth v5 (next-auth@beta) with Credentials Provider + JWT Sessions

**Rationale**:
- NextAuth is the de facto standard for Next.js authentication with excellent App Router support
- Credentials provider allows username/password authentication without external OAuth dependencies
- JWT sessions are stateless and suitable for small-scale family deployment (10 users)
- Role-based access control (RBAC) can be encoded in JWT payload with `role` field
- No external auth service dependencies align with self-hosted constraint

**Alternatives Considered**:
- **Passport.js**: More complex setup, Express-oriented, not Next.js native
- **Auth0/Clerk**: External SaaS dependency violates self-hosted constraint
- **Custom JWT implementation**: Reinventing the wheel, lacks security best practices

**Implementation Notes**:
- Use Prisma User model with `role` enum: `PARENT | CHILD`
- Hash passwords with bcrypt (industry standard, built into NextAuth)
- Configure JWT secret via environment variable
- Session maxAge: 30 days for "Remember Me", 7 days default

---

### 2. Email Notification System

**Decision**: NodeMailer + SendGrid (production) / MailHog (development) with signed token-based action links

**Rationale**:
- NodeMailer is Node.js standard SMTP client with excellent TypeScript support
- SendGrid provides reliable transactional email with 100 emails/day free tier (sufficient for 10-user family)
- MailHog allows local email testing during development without external dependencies
- Signed tokens (JWT) enable secure one-click email actions without login
- Token expiration prevents replay attacks and stale link usage

**Alternatives Considered**:
- **Postmark**: Good alternative but SendGrid free tier is adequate
- **AWS SES**: Requires AWS account, more complex setup
- **Direct SMTP**: High spam risk, requires email server configuration

**Implementation Notes**:
- Create email templates with HTML/plaintext fallback
- Embed action links with JWT tokens: `https://app.com/api/approve?token=<JWT>`
- JWT payload: `{ taskId, action: 'approve' | 'reject', userId, exp }`
- Token expiration: 7 days for approvals, 14 days for completion reviews
- Use HMAC-SHA256 signature with secret from environment variable
- Include task context in email body (title, description, points, child name)

---

### 3. Database Schema & ORM

**Decision**: Prisma ORM with PostgreSQL 15

**Rationale**:
- Prisma is TypeScript-native with excellent type safety and autocompletion
- Declarative schema with migrations supports version control and deployment automation
- PostgreSQL provides ACID guarantees, JSON support, and proven reliability
- Prisma Client generation ensures compile-time type checking for all queries
- Built-in connection pooling suitable for containerized deployment

**Alternatives Considered**:
- **TypeORM**: More complex, less TypeScript-native
- **Raw SQL**: No type safety, manual migration management
- **MongoDB**: Overkill for relational data, less suited to transactional workflows

**Implementation Notes**:
- Define Prisma schema in `prisma/schema.prisma`
- Use enums for constrained fields: `TaskStatus`, `UserRole`, `ActionType`
- Implement soft deletes where appropriate (tasks may need archival)
- Use Prisma transactions for atomic operations (point awards, status updates)
- Configure DATABASE_URL via environment variable

**Key Entities**:
- User (id, username, email, passwordHash, role, createdAt)
- Task (id, title, description, photoUrl, status, points, sharedFlag, timestamps)
- Sprint (id, name, startDate, endDate, prizeTitle, prizeImageUrl, active, winnerId)
- TaskLog (id, taskId, userId, action, timestamp, notes)
- PointsLog (id, userId, taskId, points, timestamp, reason)
- Notification (id, userId, type, content, actionToken, sentAt, readAt)

---

### 4. File Upload Handling

**Decision**: Next.js API routes with local filesystem storage + file size validation

**Rationale**:
- Task photo uploads are small (< 5 MB per spec constraint)
- Local filesystem storage is simple, no external service dependencies
- Next.js API routes handle multipart/form-data with `formidable` or `multer`
- Serve uploaded files via Next.js public directory or dedicated API route
- Total storage needs are minimal (10 users * avg 10 photos/week * 5 MB = ~500 MB/week)

**Alternatives Considered**:
- **AWS S3/Cloudflare R2**: External dependency, overkill for small scale
- **Database BLOB storage**: Poor performance for file serving
- **Base64 in database**: Inefficient, bloats database size

**Implementation Notes**:
- Store uploads in Docker volume: `/app/uploads/task-photos/`
- Use unique filenames: `${taskId}-${timestamp}-${uuid}.${ext}`
- Validate MIME types: `image/jpeg`, `image/png`, `image/webp`
- Enforce 5 MB max file size at API route level
- Serve files via `/api/files/[taskId]/[filename]` with authentication check
- Clean up orphaned files on task deletion (background job or manual)

---

### 5. Sprint Management & Leaderboard

**Decision**: Cron-based sprint status polling + in-memory leaderboard calculation

**Rationale**:
- Sprints have clear start/end dates, no need for real-time event processing
- Cron job (via node-cron or Next.js Edge Runtime) checks daily for sprint expiration
- Leaderboard calculated on-demand from PointsLog aggregation (GROUP BY userId)
- Small user scale (10 users) makes in-memory aggregation trivial
- No need for Redis or external cache at this scale

**Alternatives Considered**:
- **Event-driven architecture**: Overkill for simple date-based triggers
- **Database triggers**: Complex, harder to debug
- **Manual sprint closure**: Defeats automation goal

**Implementation Notes**:
- Cron job runs daily at midnight: check if active sprint's `endDate < now()`
- On sprint end: calculate winner, create SprintResult record, send winner email
- Leaderboard API: `GET /api/leaderboard` returns sorted user points for active sprint
- Cache leaderboard response for 30 seconds (CDN or stale-while-revalidate)
- Historical sprint data preserved in SprintResult table

---

### 6. Docker Compose & Unraid Deployment

**Decision**: Multi-container setup with app container + PostgreSQL container + optional MailHog container

**Rationale**:
- Docker Compose provides declarative container orchestration
- Separate containers for app and database follow single-responsibility principle
- Persistent volumes ensure data survives container restarts
- MailHog container for development email testing (disabled in production)
- Nginx Proxy Manager integration via Docker network

**Alternatives Considered**:
- **Single monolithic container**: Harder to manage, less modular
- **Kubernetes**: Massive overkill for single-host deployment
- **Docker Swarm**: Unnecessary complexity for non-clustered deployment

**Implementation Notes**:
- Create `docker-compose.yml` at repository root
- App container: Node 20 Alpine base, Next.js production build
- PostgreSQL container: official `postgres:15-alpine` image
- Persistent volumes: `postgres_data`, `app_uploads`
- Environment variables via `.env` file (not committed to git)
- Expose app on port 3000, PostgreSQL on internal network only
- MailHog on port 8025 (web UI) and 1025 (SMTP) for development
- Configure Nginx Proxy Manager to proxy `housecup.local` → app:3000

**docker-compose.yml structure**:
```yaml
services:
  app:
    build: .
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: "postgresql://user:pass@postgres:5432/housecup"
      NEXTAUTH_SECRET: "${NEXTAUTH_SECRET}"
      SENDGRID_API_KEY: "${SENDGRID_API_KEY}"
      SMTP_HOST: "${SMTP_HOST}"
      SMTP_PORT: "${SMTP_PORT}"
    volumes:
      - ./uploads:/app/uploads
    depends_on:
      - postgres

  postgres:
    image: postgres:15-alpine
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      POSTGRES_DB: housecup
      POSTGRES_USER: "${DB_USER}"
      POSTGRES_PASSWORD: "${DB_PASSWORD}"

  mailhog: # development only
    image: mailhog/mailhog
    ports: ["1025:1025", "8025:8025"]
```

---

### 7. Testing Strategy

**Decision**: Vitest for unit tests + Playwright for integration tests + Prisma seeding for test data

**Rationale**:
- Vitest is Vite-native, fast, and TypeScript-first (Next.js 14 supports Vite)
- Playwright provides end-to-end browser testing with excellent Next.js integration
- Prisma seeding creates reproducible test database states
- Contract tests via Playwright can verify email notification workflows
- Test-first discipline per constitution requires this infrastructure before implementation

**Alternatives Considered**:
- **Jest**: Slower than Vitest, more configuration needed
- **Cypress**: Good but Playwright has better TypeScript support and debugging
- **Manual testing**: Not sustainable, violates test-first principle

**Implementation Notes**:
- Vitest config: `vitest.config.ts` at repo root
- Playwright config: `playwright.config.ts` for E2E tests
- Test database: separate PostgreSQL container or in-memory SQLite for speed
- Prisma seed scripts: `prisma/seed.ts` with parent users, child users, sample tasks
- Test organization:
  - `tests/unit/` - business logic, point calculations, utility functions
  - `tests/integration/` - API routes, database interactions
  - `tests/e2e/` - full user journeys via Playwright

**Test Scenarios (from spec)**:
- User Story 1: Child suggests task → parent approves → child completes → parent inspects
- User Story 2: Parent creates task → child claims → completes workflow
- User Story 3: Sprint countdown → leaderboard updates → winner announcement
- User Story 4: Email approval links with token validation
- User Story 5: Role-based access control enforcement

---

## Technology Stack Summary

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Framework | Next.js | 14 (App Router) | Full-stack React framework |
| Language | TypeScript | 5.x | Type-safe application code |
| Styling | Tailwind CSS | 3.x | Utility-first CSS framework |
| Database | PostgreSQL | 15 | Relational data store |
| ORM | Prisma | 5.x | Type-safe database client |
| Auth | NextAuth | 5.x (beta) | Authentication & sessions |
| Email | NodeMailer + SendGrid | Latest | Email notifications |
| Testing (unit) | Vitest | Latest | Fast TypeScript testing |
| Testing (E2E) | Playwright | Latest | Browser automation |
| Containerization | Docker Compose | Latest | Multi-container orchestration |
| Reverse Proxy | Nginx Proxy Manager | N/A (external) | HTTPS termination |

---

## Open Questions / Future Research

1. **Photo storage cleanup**: Should orphaned photos be deleted immediately or after retention period?
   - **Recommendation**: 30-day soft delete to allow recovery if parent rejects completion

2. **Point adjustment workflow**: Should manual point adjustments require approval from multiple parents?
   - **Recommendation**: Single parent approval sufficient for MVP, log all adjustments for transparency

3. **Concurrent task claim race condition**: Use database transactions or optimistic locking?
   - **Recommendation**: Prisma transactions with `update` WHERE status='Open' ensures atomic claim

4. **Email deliverability**: How to handle bounced emails or parent email address changes?
   - **Recommendation**: Log bounce events, surface error to admin dashboard (future enhancement)

5. **Timezone handling**: Should sprints use UTC or server local time?
   - **Recommendation**: Server local time per assumptions, document in quickstart.md

---

## Phase 0 Completion Checklist

- [x] Authentication strategy defined (NextAuth + JWT)
- [x] Email notification system designed (NodeMailer + SendGrid + signed tokens)
- [x] Database schema approach documented (Prisma + PostgreSQL)
- [x] File upload strategy defined (local filesystem + validation)
- [x] Sprint management approach documented (cron-based polling)
- [x] Container deployment strategy defined (Docker Compose + Unraid)
- [x] Testing strategy documented (Vitest + Playwright + Prisma seeding)
- [x] All NEEDS CLARIFICATION items from spec resolved

**Status**: Phase 0 Complete - Ready for Phase 1 (Design & Contracts)
