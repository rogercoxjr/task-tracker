# task-tracker Development Guidelines

Auto-generated from all feature plans. Last updated: 2025-10-30

## Active Technologies

- TypeScript 5.x + Next.js 14, React 18, Tailwind CSS 3.x, Prisma ORM, NextAuth (001-cox-house-cup)
- PostgreSQL 15 (001-cox-house-cup)
- NodeMailer + SendGrid (email notifications) (001-cox-house-cup)
- Vitest (unit testing) (001-cox-house-cup)
- Playwright (E2E testing) (001-cox-house-cup)

## Project Structure

```text
app/                    # Next.js 14 App Router
  ├── (auth)/          # Authentication routes
  ├── (dashboard)/     # Protected dashboard routes
  └── api/             # API routes (backend)
src/
  ├── components/      # React components
  ├── lib/             # Utilities and configuration
  ├── services/        # Business logic
  └── types/           # TypeScript definitions
prisma/
  ├── schema.prisma    # Database schema
  └── migrations/      # Database migrations
tests/
  ├── unit/            # Vitest unit tests
  ├── integration/     # Vitest integration tests
  └── e2e/             # Playwright E2E tests
```

## Commands

npm test && npm run lint

## Code Style

- TypeScript 5.x: Follow strict mode, no implicit any
- Next.js 14: Use App Router conventions, React Server Components
- Prisma: Use transactions for atomic operations
- Testing: Test-first discipline (TDD red-green-refactor)

## Recent Changes

- 001-cox-house-cup: Added TypeScript 5.x + Next.js 14, React 18, Tailwind CSS 3.x, Prisma ORM, NextAuth, PostgreSQL 15, NodeMailer, SendGrid, Vitest, Playwright

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
