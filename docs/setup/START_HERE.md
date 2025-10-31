# START HERE: Phase 1 Setup Execution

**Project**: Cox House Cup (task-tracker)
**Location**: `/Users/rogercox/task-tracker`
**Status**: Configuration Ready, Installation Pending

---

## Quick Start (Recommended)

Execute everything with one command:

```bash
cd /Users/rogercox/task-tracker
chmod +x run_and_report.sh
./run_and_report.sh
```

This will:
- Run all three setup scripts (T001, T002, T009-T010)
- Capture detailed logs
- Generate a comprehensive report
- Verify installation
- Time: **10-18 minutes**

After completion, you'll have:
- `SETUP_EXECUTION_REPORT.md` - Detailed results
- `setup_execution_log.txt` - Full installation logs

---

## Alternative: Manual Step-by-Step

If you prefer to run each step manually:

```bash
cd /Users/rogercox/task-tracker

# Step 1: Make scripts executable
chmod +x setup_t001.sh setup_t002.sh setup_t009_t010.sh

# Step 2: Initialize Next.js (3-5 minutes)
./setup_t001.sh

# Step 3: Install core dependencies (2-3 minutes)
./setup_t002.sh

# Step 4: Install test frameworks (5-10 minutes)
./setup_t009_t010.sh
```

---

## What These Scripts Do

### setup_t001.sh (T001)
- Runs `npx create-next-app@latest`
- Creates package.json, tsconfig.json
- Creates app/ directory with Next.js files
- Installs React, Next.js, TypeScript, Tailwind CSS

### setup_t002.sh (T002)
- Installs Prisma and @prisma/client
- Initializes Prisma with PostgreSQL
- Creates .env and .env.example
- Installs tsx for database seeds

### setup_t009_t010.sh (T009-T010)
- Installs Vitest testing framework
- Installs Playwright E2E framework
- Downloads browser binaries (Chrome, Firefox, Safari)
- ~500MB download size

---

## After Installation

### 1. Add Test Scripts to package.json

Open `package.json` and add these to the `"scripts"` section:

```json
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
```

### 2. Validate Installation

```bash
# Verify build works
npm run build

# Run tests
npm test

# Check Playwright
npm run test:e2e
```

### 3. Verify Files Created

Expected directory structure:
```
task-tracker/
├── app/              # Next.js App Router
│   ├── layout.tsx
│   └── page.tsx
├── prisma/           # Database schema
│   └── schema.prisma
├── tests/            # Test files
│   ├── setup.ts
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── node_modules/     # Dependencies
├── package.json      # Project config
├── tsconfig.json     # TypeScript config
├── .env              # Environment variables
└── .env.example      # Environment template
```

---

## Troubleshooting

### If scripts fail

**Check Node.js version:**
```bash
node --version  # Should be 18.x or higher
npm --version
```

**Check disk space:**
```bash
df -h .  # Need at least 2GB free
```

**Clear npm cache:**
```bash
npm cache clean --force
```

**Check network:**
```bash
ping registry.npmjs.org
```

### Common Issues

**"Directory not empty"** - Normal for our setup, scripts handle this

**"Browser download failed"** - Retry with:
```bash
npx playwright install --force
```

**"Out of memory"** - Increase Node memory:
```bash
export NODE_OPTIONS="--max-old-space-size=4096"
./setup_t009_t010.sh
```

---

## What You'll Report Back

After running the scripts, provide:

1. **Exit status** of each script (success/failure)
2. **Error messages** (if any)
3. **Build result**: Output of `npm run build`
4. **Test result**: Output of `npm test`
5. **File verification**: Output of `ls -la`

Or simply share the generated `SETUP_EXECUTION_REPORT.md` file!

---

## Ready to Execute?

**Automated (Recommended)**:
```bash
cd /Users/rogercox/task-tracker && chmod +x run_and_report.sh && ./run_and_report.sh
```

**Manual**:
```bash
cd /Users/rogercox/task-tracker && chmod +x setup_t001.sh setup_t002.sh setup_t009_t010.sh && ./setup_t001.sh && ./setup_t002.sh && ./setup_t009_t010.sh
```

---

## Documentation References

- **EXECUTE_NOW.md** - Detailed execution guide
- **VALIDATION_REPORT_T001_T010.md** - Pre-execution validation
- **TESTING_SETUP_T009_T010.md** - Test framework details
- **specs/001-cox-house-cup/tasks.md** - Full task list

---

**Estimated Time**: 10-18 minutes
**Next Phase**: Phase 2 - Foundational Infrastructure (30 tasks)

**Let's go!** 🚀
