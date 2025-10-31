# Phase 1 Setup Execution Guide

**Date**: 2025-10-30
**Project**: Cox House Cup (task-tracker)
**Phase**: Phase 1 - Setup & Project Initialization

## Current Status

✅ **Configuration files created** (T003-T010)
❌ **Installation pending** (T001-T002)

## What Needs to Run

The following setup scripts will:

1. **setup_t001.sh** - Initialize Next.js 14 project
   - Run: `npx create-next-app@latest`
   - Create package.json, app/ directory, Next.js files
   - Install React, Next.js, TypeScript, Tailwind CSS
   - Time: 3-5 minutes

2. **setup_t002.sh** - Install core dependencies
   - Install Prisma and @prisma/client
   - Initialize Prisma with PostgreSQL
   - Create .env and .env.example files
   - Install tsx for seed scripts
   - Time: 2-3 minutes

3. **setup_t009_t010.sh** - Install test frameworks
   - Install Vitest and testing utilities
   - Install Playwright
   - Download browser binaries (Chrome, Firefox, Safari)
   - Time: 5-10 minutes

**Total Time**: 10-18 minutes

## Quick Execution (Recommended)

```bash
cd /Users/rogercox/task-tracker

# Make all scripts executable
chmod +x setup_t001.sh setup_t002.sh setup_t009_t010.sh

# Run all setup scripts in sequence
./setup_t001.sh && ./setup_t002.sh && ./setup_t009_t010.sh
```

## Step-by-Step Execution

If you prefer to run each step individually:

### Step 1: Make Scripts Executable

```bash
cd /Users/rogercox/task-tracker
chmod +x setup_t001.sh setup_t002.sh setup_t009_t010.sh
ls -la *.sh | grep setup_
```

**Expected**: Scripts should have execute permission (x flag)

### Step 2: Execute T001 - Initialize Next.js

```bash
cd /Users/rogercox/task-tracker
./setup_t001.sh
```

**Expected Output**:
```
Initializing Next.js 14 project with TypeScript...
Creating a new Next.js app in /Users/rogercox/task-tracker
...
Next.js initialization complete!

Installed packages:
"next": "^14.x.x"
"react": "^18.x.x"
"typescript": "^5.x.x"
```

**Verification**:
```bash
ls -la package.json app/ node_modules/
cat package.json | grep -E '"next"|"react"'
```

**If This Fails**:
- Error: "directory not empty" - You may need to use a fresh directory
- Error: network issues - Check internet connection
- Error: npm not found - Install Node.js first

### Step 3: Execute T002 - Install Core Dependencies

```bash
cd /Users/rogercox/task-tracker
./setup_t002.sh
```

**Expected Output**:
```
Installing Prisma packages...
Initializing Prisma with PostgreSQL...
✔ Your Prisma schema was created at prisma/schema.prisma

Updating .env with development database URL...
Creating .env.example template...
Installing tsx for seed scripts...

Prisma configuration complete!

Installed Prisma packages:
"prisma": "^x.x.x"
"@prisma/client": "^x.x.x"
```

**Verification**:
```bash
ls -la prisma/ .env .env.example
cat package.json | grep prisma
```

**If This Fails**:
- Error: package.json not found - Run T001 first
- Error: npm install fails - Clear npm cache: `npm cache clean --force`

### Step 4: Execute T009-T010 - Install Test Frameworks

```bash
cd /Users/rogercox/task-tracker
./setup_t009_t010.sh
```

**Expected Output**:
```
==========================================
T009-T010: Testing Framework Setup
==========================================

✓ Found package.json

📦 Installing Vitest and testing utilities...
✓ Vitest dependencies installed

📦 Installing Playwright...
✓ Playwright installed

🌐 Installing Playwright browsers...
Downloading Chromium...
Downloading Firefox...
Downloading WebKit...
✓ Playwright browsers installed

✓ vitest.config.ts exists
✓ playwright.config.ts exists
✓ tests/ directory exists

==========================================
✅ T009-T010 Setup Complete!
==========================================
```

**Verification**:
```bash
ls -la vitest.config.ts playwright.config.ts tests/
cat package.json | grep -E '"vitest"|"playwright"'
npx playwright --version
```

**If This Fails**:
- Error: package.json not found - Run T001-T002 first
- Error: browser download fails - Check disk space (browsers are ~500MB)
- Error: permissions - May need sudo on some systems

## Post-Installation: Add Test Scripts

After all three scripts complete, manually add test scripts to package.json:

```bash
# Open package.json in editor
nano package.json
# or
code package.json
```

Add these scripts to the "scripts" section:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "test:watch": "vitest --watch",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",
    "test:e2e:headed": "playwright test --headed",
    "db:migrate": "prisma migrate dev",
    "db:generate": "prisma generate",
    "db:push": "prisma db push",
    "db:studio": "prisma studio",
    "db:seed": "tsx prisma/seed.ts"
  }
}
```

## Final Validation

After completing all steps, verify the installation:

### 1. Check Package.json

```bash
cat package.json | head -20
```

Should show:
- name: "task-tracker" or similar
- version: "0.1.0"
- dependencies with next, react, etc.

### 2. Check Dependencies

```bash
cat package.json | grep -E '"(next|react|prisma|vitest|playwright)"'
```

Should show all key packages.

### 3. Check Directory Structure

```bash
ls -la
```

Should include:
- app/ - Next.js App Router directory
- prisma/ - Prisma schema and migrations
- tests/ - Test files
- node_modules/ - Installed packages
- package.json
- tsconfig.json
- .env, .env.example

### 4. Try Building

```bash
npm run build
```

Should output:
```
> task-tracker@0.1.0 build
> next build

✓ Creating an optimized production build
✓ Compiled successfully
...
```

### 5. Try Running Tests

```bash
npm test
```

Should run Vitest and execute example tests.

### 6. Check Playwright

```bash
npm run test:e2e
```

Should run E2E tests (may fail if dev server not running, which is expected).

## Success Criteria

✅ All scripts completed without errors
✅ package.json exists with all dependencies
✅ app/ directory created with layout.tsx and page.tsx
✅ prisma/ directory created with schema.prisma
✅ tests/ directory with example tests
✅ `npm run build` succeeds
✅ `npm test` runs (tests may fail but runner works)
✅ Configuration files present (tsconfig.json, etc.)

## What to Report Back

After running the scripts, provide:

1. **Success/Failure Status** for each script
2. **Error Messages** (if any)
3. **Package.json Dependencies List**:
   ```bash
   cat package.json | jq '.dependencies, .devDependencies'
   ```
4. **Directory Structure**:
   ```bash
   tree -L 2 -I node_modules
   # or
   ls -laR | head -100
   ```
5. **Build Result**:
   ```bash
   npm run build 2>&1 | tail -20
   ```
6. **Test Result**:
   ```bash
   npm test 2>&1 | head -20
   ```

## Troubleshooting

### If setup_t001.sh fails

**Issue**: "Directory not empty"
```bash
# Option 1: Use a subdirectory
mkdir cox-house-cup
cd cox-house-cup
# Re-run scripts
```

**Issue**: "npm not found"
```bash
# Install Node.js first
# macOS: brew install node
# Or download from nodejs.org
```

### If setup_t002.sh fails

**Issue**: "Prisma init failed"
```bash
# Clear and try again
rm -rf prisma/
npm install prisma --save-dev
npx prisma init
```

### If setup_t009_t010.sh fails

**Issue**: "Browser download failed"
```bash
# Clear cache and retry
npx playwright install --force
```

**Issue**: "Out of disk space"
```bash
# Check disk space
df -h
# Browsers need ~500MB
```

## Next Steps After Completion

1. ✅ Validate installation (run verification commands)
2. ✅ Add test scripts to package.json
3. ✅ Commit changes to git
4. Continue with Phase 2: Foundational Infrastructure
   - Database schema and migrations
   - Docker Compose setup
   - Authentication implementation
   - Email service setup

## Estimated Timeline

- **Setup Execution**: 10-18 minutes
- **Validation**: 5 minutes
- **Documentation**: 5 minutes
- **Total**: ~20-30 minutes

---

## Ready to Execute?

Run this command to start:

```bash
cd /Users/rogercox/task-tracker && chmod +x setup_t001.sh setup_t002.sh setup_t009_t010.sh && ./setup_t001.sh && ./setup_t002.sh && ./setup_t009_t010.sh
```

Then report back the results!
