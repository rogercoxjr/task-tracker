# Testing Framework Setup: T009-T010

**Status**: ✅ Configuration Complete
**Tasks**: T009 (Vitest), T010 (Playwright)
**Date**: 2025-10-30

## Overview

This document describes the testing framework setup for the Cox House Cup project, including Vitest for unit/integration tests and Playwright for end-to-end tests.

---

## What Was Created

### Configuration Files

#### 1. **vitest.config.ts**
Complete Vitest configuration with:
- JSDoc environment for React testing
- Code coverage with V8 provider (70% threshold)
- Path aliases matching project structure
- Global test setup
- Mock configuration

#### 2. **playwright.config.ts**
Complete Playwright configuration with:
- Multi-browser support (Chrome, Firefox, Safari)
- Mobile viewport testing (Pixel 5, iPhone 12)
- Tablet viewport (iPad Pro)
- Screenshot/video capture on failure
- Automatic dev server startup
- HTML and JSON reporters

#### 3. **tests/setup.ts**
Global Vitest setup file:
- React Testing Library cleanup
- Environment variable mocking
- Next.js router mocks
- NextAuth session mocks
- Global test utilities

### Test Directory Structure

```
tests/
├── setup.ts                      # Vitest global setup
├── unit/
│   └── example.test.ts          # Sample unit tests
├── integration/
│   └── example.test.ts          # Sample integration tests
└── e2e/
    └── example.spec.ts          # Sample E2E tests
```

---

## Installation Instructions

### Prerequisites

⚠️ **IMPORTANT**: T001-T002 must be completed first (Next.js initialized with package.json)

Check if prerequisites are met:
```bash
# Verify package.json exists
ls package.json

# If missing, run T001-T002 setup first
./setup_t001.sh
./setup_t002.sh
```

### Automated Installation

```bash
# Make script executable
chmod +x setup_t009_t010.sh

# Run setup script
./setup_t009_t010.sh
```

The script will:
1. Install Vitest and testing utilities
2. Install Playwright
3. Download browser binaries
4. Verify all configurations

**Estimated time**: 5-10 minutes (browser downloads are large)

### Manual Installation

If you prefer manual installation:

```bash
# T009: Install Vitest
npm install --save-dev \
  vitest \
  @vitest/ui \
  @vitest/coverage-v8 \
  @vitejs/plugin-react \
  jsdom \
  @testing-library/react \
  @testing-library/jest-dom \
  @testing-library/user-event

# T010: Install Playwright
npm install --save-dev @playwright/test

# Install Playwright browsers
npx playwright install chromium firefox webkit
```

---

## Package.json Scripts

After installation, add these scripts to `package.json`:

```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "test:watch": "vitest --watch",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",
    "test:e2e:headed": "playwright test --headed",
    "test:e2e:debug": "playwright test --debug"
  }
}
```

---

## Running Tests

### Unit & Integration Tests (Vitest)

```bash
# Run all tests
npm test

# Run with UI
npm run test:ui

# Run with coverage report
npm run test:coverage

# Watch mode (re-run on file changes)
npm run test:watch

# Run specific test file
npm test tests/unit/example.test.ts
```

### E2E Tests (Playwright)

```bash
# Run all E2E tests
npm run test:e2e

# Run with UI mode
npm run test:e2e:ui

# Run in headed mode (see browser)
npm run test:e2e:headed

# Debug mode
npm run test:e2e:debug

# Run specific browser
npx playwright test --project=chromium

# Run specific test file
npx playwright test tests/e2e/example.spec.ts
```

---

## Configuration Details

### Vitest Configuration

**Test Environment**: jsdom (simulates browser DOM)

**Path Aliases**:
- `@/` → `src/`
- `@/components` → `src/components`
- `@/lib` → `src/lib`
- `@/services` → `src/services`
- `@/models` → `src/models`
- `@/types` → `src/types`

**Coverage Thresholds**: 70% (lines, functions, branches, statements)

**Test Patterns**:
- Unit: `tests/unit/**/*.test.{ts,tsx}`
- Integration: `tests/integration/**/*.test.{ts,tsx}`

**Mocks**:
- Next.js router (useRouter, usePathname, useSearchParams)
- NextAuth (useSession, signIn, signOut)
- Environment variables (DATABASE_URL, NEXTAUTH_SECRET, etc.)

### Playwright Configuration

**Base URL**: http://localhost:3000 (configurable via `PLAYWRIGHT_BASE_URL`)

**Browsers**:
- Desktop: Chrome, Firefox, Safari
- Mobile: Pixel 5 (Chrome), iPhone 12 (Safari)
- Tablet: iPad Pro

**Timeouts**:
- Test timeout: 30 seconds
- Action timeout: 10 seconds
- Navigation timeout: 30 seconds

**Artifacts** (on failure):
- Screenshots
- Videos
- Traces

**Reports**:
- HTML report: `playwright-report/index.html`
- JSON report: `test-results/results.json`
- Console list output

---

## Writing Tests

### Unit Test Example

```typescript
// tests/unit/utils.test.ts
import { describe, it, expect } from 'vitest'
import { calculateSprintDaysRemaining } from '@/lib/utils'

describe('Sprint Utilities', () => {
  it('should calculate days remaining correctly', () => {
    const endDate = new Date('2025-12-31')
    const today = new Date('2025-12-25')

    const result = calculateSprintDaysRemaining(endDate, today)

    expect(result).toBe(6)
  })
})
```

### Integration Test Example

```typescript
// tests/integration/task-api.test.ts
import { describe, it, expect } from 'vitest'

describe('Task API', () => {
  it('should create a new task', async () => {
    const response = await fetch('/api/tasks', {
      method: 'POST',
      body: JSON.stringify({
        title: 'Test Task',
        description: 'Test Description',
        points: 10
      })
    })

    expect(response.ok).toBe(true)
    const data = await response.json()
    expect(data).toHaveProperty('id')
  })
})
```

### E2E Test Example

```typescript
// tests/e2e/task-workflow.spec.ts
import { test, expect } from '@playwright/test'

test('child can suggest and complete a task', async ({ page }) => {
  // Login as child
  await page.goto('/login')
  await page.fill('input[name="email"]', 'child@example.com')
  await page.fill('input[name="password"]', 'password123')
  await page.click('button[type="submit"]')

  // Create task
  await page.goto('/child/tasks/new')
  await page.fill('input[name="title"]', 'Clean my room')
  await page.fill('input[name="points"]', '10')
  await page.click('button[type="submit"]')

  // Verify success
  await expect(page.locator('text=Task created')).toBeVisible()
})
```

---

## Test Structure Guidelines

### Unit Tests (`tests/unit/`)
- Test individual functions/utilities
- Mock external dependencies
- Fast execution (<100ms per test)
- No database or API calls

### Integration Tests (`tests/integration/`)
- Test API endpoints
- Test database operations
- Test service interactions
- Use test database
- Cleanup after tests

### E2E Tests (`tests/e2e/`)
- Test complete user journeys
- Test across multiple pages
- Test user interactions
- Run against actual application
- Slower but comprehensive

---

## Coverage Reports

After running `npm run test:coverage`, view reports:

```bash
# Open HTML coverage report
open coverage/index.html

# View console summary
# (automatically displayed after coverage run)

# Coverage files location
coverage/
├── index.html          # Interactive HTML report
├── lcov.info          # LCOV format (for CI)
├── coverage-final.json # JSON format
└── ...
```

---

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Run unit tests
        run: npm run test:coverage

      - name: Run E2E tests
        run: npm run test:e2e

      - name: Upload coverage
        uses: codecov/codecov-action@v3
```

---

## Troubleshooting

### Vitest Issues

**Problem**: `Cannot find module '@testing-library/jest-dom/vitest'`
```bash
npm install --save-dev @testing-library/jest-dom
```

**Problem**: Path aliases not working
- Verify `vitest.config.ts` has correct path mappings
- Match aliases in `tsconfig.json`

**Problem**: Tests timing out
- Increase timeout in `vitest.config.ts`: `testTimeout: 20000`

### Playwright Issues

**Problem**: Browsers not installed
```bash
npx playwright install
```

**Problem**: Port 3000 already in use
- Change port in `playwright.config.ts`: `baseURL: 'http://localhost:3001'`
- Update Next.js dev port: `npm run dev -- -p 3001`

**Problem**: Tests fail in CI but pass locally
- Enable headed mode to debug: `npx playwright test --headed`
- Check for timing issues (add `waitForLoadState`)
- Verify environment variables

### General Issues

**Problem**: Out of memory errors
- Increase Node memory: `NODE_OPTIONS=--max-old-space-size=4096 npm test`

**Problem**: Slow test execution
- Run tests in parallel: `vitest --threads`
- Use test sharding for Playwright

---

## Next Steps

### Immediate (Complete Phase 1)

- [ ] **T006**: Configure TypeScript strict mode
- [ ] **T007**: Create .env.example template
- [ ] **T008**: Configure Next.js settings

### After Phase 1

- [ ] **Phase 2**: Foundational Infrastructure (Database, Docker, Auth)
- [ ] **Phase 3**: User Story 5 - Authentication
- [ ] Write actual unit tests for utilities
- [ ] Write contract tests for API endpoints
- [ ] Write E2E tests for user journeys

---

## Validation Checklist

✅ Configuration files created:
- [x] vitest.config.ts
- [x] playwright.config.ts
- [x] tests/setup.ts

✅ Example tests created:
- [x] tests/unit/example.test.ts
- [x] tests/integration/example.test.ts
- [x] tests/e2e/example.spec.ts

✅ Installation complete:
- [ ] Vitest dependencies installed
- [ ] Playwright installed
- [ ] Browser binaries downloaded

✅ Scripts added to package.json:
- [ ] test scripts
- [ ] test:ui scripts
- [ ] test:coverage scripts
- [ ] test:e2e scripts

✅ Tests run successfully:
- [ ] `npm test` passes
- [ ] `npm run test:e2e` passes (requires Next.js running)

---

## Success Criteria

**T009 Success** (Vitest):
- ✅ vitest.config.ts created with proper settings
- ✅ Test setup file with mocks created
- ✅ Example unit tests created
- ✅ Example integration tests created
- ⏳ Vitest dependencies installed (run setup script)
- ⏳ Tests can run with `npm test`

**T010 Success** (Playwright):
- ✅ playwright.config.ts created with multi-browser support
- ✅ Example E2E tests created
- ⏳ Playwright installed (run setup script)
- ⏳ Browsers downloaded
- ⏳ E2E tests can run with dev server

---

## Summary

**What's Ready**:
- Complete test framework configuration
- Test directory structure
- Example tests for all test types
- Installation automation script
- Comprehensive documentation

**What's Needed**:
1. Run `./setup_t009_t010.sh` to install dependencies
2. Add test scripts to `package.json`
3. Verify tests run successfully
4. Complete remaining Phase 1 tasks (T006-T008)

**Estimated Installation Time**: 5-10 minutes

**Phase 1 Progress**: 7/10 tasks complete (70%)
