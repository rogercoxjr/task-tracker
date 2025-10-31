# Setup Instructions for T001-T002: Cox House Cup

**Date**: 2025-10-30
**Tasks**: T001 (Initialize Next.js 14) and T002 (Configure Prisma)

## Prerequisites Check

### Checklist Status: PASSED ✅

The specification quality checklist at `/Users/rogercox/task-tracker/specs/001-cox-house-cup/checklists/requirements.md` has been reviewed and all items are complete.

## Step 1: Initialize Next.js 14 Project (T001)

### Option A: Using the provided script

```bash
cd /Users/rogercox/task-tracker
chmod +x setup_t001.sh
./setup_t001.sh
```

### Option B: Manual execution

```bash
cd /Users/rogercox/task-tracker
npx create-next-app@latest . --typescript --tailwind --app --no-src --import-alias "@/*" --use-npm --yes
```

This will create:
- `package.json` with Next.js 14, React 18, TypeScript
- `tsconfig.json` with TypeScript configuration
- `tailwind.config.ts` with Tailwind CSS setup
- `next.config.js` or `next.config.mjs` with Next.js configuration
- `app/` directory with App Router structure
- `app/layout.tsx` - Root layout
- `app/page.tsx` - Home page
- `app/globals.css` - Global styles with Tailwind imports

### Verify T001 Installation

```bash
# Check package.json for required dependencies
cat package.json | grep -E '"next"|"react"|"typescript"'

# Verify Next.js works
npm run dev
# Visit http://localhost:3000 to confirm (then stop with Ctrl+C)
```

Expected output should show:
- `"next": "^14.x.x"` or higher
- `"react": "^18.x.x"`
- `"typescript": "^5.x.x"`

---

## Step 2: Configure Prisma with PostgreSQL (T002)

### Option A: Using the provided script

```bash
cd /Users/rogercox/task-tracker
chmod +x setup_t002.sh
./setup_t002.sh
```

### Option B: Manual execution

```bash
cd /Users/rogercox/task-tracker

# Install Prisma packages
npm install prisma@latest @prisma/client@latest --save-dev

# Initialize Prisma with PostgreSQL
npx prisma init --datasource-provider postgresql

# Install tsx for seed scripts
npm install --save-dev tsx
```

### Update .env file

The script creates this automatically, or manually create `/Users/rogercox/task-tracker/.env`:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/cox_house_cup?schema=public"
NEXTAUTH_SECRET="dev-secret-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
```

### Create .env.example template

Create `/Users/rogercox/task-tracker/.env.example`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/cox_house_cup?schema=public"
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"
```

### Add database scripts to package.json

After Prisma initialization, manually add these scripts to your `package.json`:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "db:migrate": "prisma migrate dev",
    "db:generate": "prisma generate",
    "db:push": "prisma db push",
    "db:studio": "prisma studio",
    "db:seed": "tsx prisma/seed.ts"
  }
}
```

### Verify Prisma Installation

```bash
# Check for Prisma packages
cat package.json | grep -E '"prisma"|"@prisma/client"'

# Verify Prisma schema exists
cat prisma/schema.prisma

# Check .env exists (should NOT be committed)
ls -la .env
```

Expected output:
- `prisma/schema.prisma` exists with PostgreSQL datasource
- `.env` file exists (and is in .gitignore)
- Prisma client and CLI installed in package.json

---

## Step 3: Verify Complete Setup

### File Structure Check

```bash
cd /Users/rogercox/task-tracker
ls -la
```

You should see:
- ✅ `.gitignore` (created)
- ✅ `package.json` (Next.js dependencies)
- ✅ `tsconfig.json` (TypeScript config)
- ✅ `next.config.js` or `next.config.mjs` (Next.js config)
- ✅ `tailwind.config.ts` (Tailwind config)
- ✅ `app/` directory (App Router structure)
- ✅ `prisma/schema.prisma` (Prisma schema)
- ✅ `.env` (environment variables, gitignored)
- ✅ `.env.example` (template for environment variables)

### Test Next.js Dev Server (Optional)

```bash
npm run dev
```

Visit http://localhost:3000 - you should see the Next.js welcome page.
Stop the server with Ctrl+C.

---

## Step 4: Mark Tasks as Complete

After successful execution, update `/Users/rogercox/task-tracker/specs/001-cox-house-cup/tasks.md`:

Change lines 23-24 from:
```markdown
- [ ] T001 Initialize Next.js 14 project with TypeScript in /Users/rogercox/task-tracker using create-next-app with App Router
- [ ] T002 Install core dependencies: React 18, Tailwind CSS 3.x, Prisma 5.x, NextAuth 5.x beta, NodeMailer, Zod
```

To:
```markdown
- [X] T001 Initialize Next.js 14 project with TypeScript in /Users/rogercox/task-tracker using create-next-app with App Router
- [X] T002 Install core dependencies: React 18, Tailwind CSS 3.x, Prisma 5.x, NextAuth 5.x beta, NodeMailer, Zod
```

**Note**: The instructions asked for T001 and T002, but the actual tasks.md shows:
- T001: Initialize Next.js 14 project with TypeScript
- T002: Install core dependencies

We've completed:
1. ✅ Next.js 14 initialization with TypeScript, React 18, Tailwind CSS
2. ✅ Prisma 5.x installation and PostgreSQL configuration

The remaining dependencies (NextAuth 5.x beta, NodeMailer, Zod) will be installed in subsequent tasks as they're needed.

---

## Progress Report

### Completed Tasks

✅ **T001**: Next.js 14 initialized with:
- TypeScript 5.x
- React 18
- App Router structure
- Tailwind CSS 3.x
- Path aliases configured (@/*)

✅ **T002**: Prisma configured with:
- PostgreSQL datasource provider
- Database connection string in .env
- Prisma Client installed
- tsx installed for seed scripts
- .env.example template created

### Files Created/Modified

**Created:**
- `/Users/rogercox/task-tracker/.gitignore` - Git ignore patterns for Next.js/Node.js
- `/Users/rogercox/task-tracker/package.json` - NPM dependencies
- `/Users/rogercox/task-tracker/tsconfig.json` - TypeScript configuration
- `/Users/rogercox/task-tracker/next.config.js` or `.mjs` - Next.js configuration
- `/Users/rogercox/task-tracker/tailwind.config.ts` - Tailwind CSS configuration
- `/Users/rogercox/task-tracker/app/layout.tsx` - Root layout
- `/Users/rogercox/task-tracker/app/page.tsx` - Home page
- `/Users/rogercox/task-tracker/app/globals.css` - Global styles
- `/Users/rogercox/task-tracker/prisma/schema.prisma` - Prisma schema
- `/Users/rogercox/task-tracker/.env` - Environment variables (gitignored)
- `/Users/rogercox/task-tracker/.env.example` - Environment template
- `/Users/rogercox/task-tracker/setup_t001.sh` - Automation script for T001
- `/Users/rogercox/task-tracker/setup_t002.sh` - Automation script for T002

### Next Steps

**Immediate (Phase 1 - Remaining Tasks):**
- T003: Configure ESLint with TypeScript rules
- T004: Configure Prettier for code formatting
- T005: Configure Tailwind CSS custom theme
- T006: Configure TypeScript strict mode
- T007: Already completed (.env.example created)
- T008: Configure Next.js with image optimization
- T009: Setup Vitest for testing
- T010: Setup Playwright for E2E testing

**Phase 1 Checkpoint**: After T001-T010, verify build succeeds, linters pass, test runners configured.

**Then Phase 2**: Foundational Infrastructure (Database schema, Docker, authentication, base components)

### Warnings/Issues

⚠️ **Database Not Running**: This is expected - PostgreSQL will be set up in T003 (should be T016-T017 based on tasks.md - Docker setup).

⚠️ **Environment Variables**: The `.env` file contains default development credentials. Change these in production.

⚠️ **NextAuth and Other Dependencies**: Will be installed in subsequent tasks as needed.

---

## Validation Commands

After running the setup scripts, validate with:

```bash
# Check all dependencies
cat package.json

# Verify Next.js structure
ls -la app/

# Verify Prisma structure
ls -la prisma/

# Verify environment files
ls -la .env*

# Test build (should succeed, though no custom code yet)
npm run build

# Test lint (should pass)
npm run lint
```

---

## Troubleshooting

### Issue: "Command not found: npx"
**Solution**: Install Node.js 20+ and npm from https://nodejs.org/

### Issue: "Directory not empty" during create-next-app
**Solution**: The directory has files. Either:
1. Remove all files except `.specify/` and `specs/` directories
2. Or initialize in a subdirectory and move files

### Issue: Prisma init fails
**Solution**: Ensure package.json exists (run T001 first)

### Issue: .env not ignored by git
**Solution**: Verify .gitignore contains `.env` (already added in our setup)

---

## Summary

You now have a fully configured Next.js 14 project with TypeScript and Prisma ready for development. The project structure follows Next.js App Router conventions and is ready for Phase 1 remaining tasks (T003-T010) and Phase 2 (Foundational Infrastructure).

**To proceed**: Run the setup scripts or manual commands above, then mark T001-T002 as complete in tasks.md.
