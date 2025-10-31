# Cox House Cup - Quick Setup Guide

**Status**: Ready to execute T001-T002
**Estimated Time**: 15-20 minutes

---

## One-Command Execution

```bash
cd /Users/rogercox/task-tracker && \
chmod +x setup_t001.sh setup_t002.sh mark_tasks_complete.sh && \
./setup_t001.sh && \
./setup_t002.sh && \
echo "✅ Setup complete! Now manually add database scripts to package.json (see instructions below)"
```

---

## Manual Step Required

After running the above command, edit `package.json` and add these lines to the `"scripts"` section:

```json
"db:migrate": "prisma migrate dev",
"db:generate": "prisma generate",
"db:push": "prisma db push",
"db:studio": "prisma studio",
"db:seed": "tsx prisma/seed.ts"
```

---

## Mark Tasks Complete

After adding the database scripts:

```bash
./mark_tasks_complete.sh
```

---

## Verify Installation

```bash
# Check all is well
npm run build
npm run lint

# Start development server
npm run dev
```

Visit http://localhost:3000 to see Next.js running.

---

## Commit Changes

```bash
git add .
git commit -m "feat: Initialize Next.js 14 with TypeScript and Prisma (T001-T002)"
```

---

## What Was Created

### Infrastructure
- ✅ `.gitignore` - Git ignore patterns
- ✅ Next.js 14 with TypeScript and App Router
- ✅ Prisma configured with PostgreSQL
- ✅ Tailwind CSS configured
- ✅ Environment files (.env, .env.example)

### Documentation
- ✅ `SETUP_T001_T002.md` - Comprehensive setup guide
- ✅ `EXECUTE_SETUP.md` - Quick execution guide
- ✅ `PROGRESS_REPORT_T001_T002.md` - Detailed progress report
- ✅ `README_SETUP.md` - This file

### Scripts
- ✅ `setup_t001.sh` - Next.js initialization
- ✅ `setup_t002.sh` - Prisma configuration
- ✅ `mark_tasks_complete.sh` - Update tasks.md

---

## Next Steps

After T001-T002 completion, proceed with:

**Phase 1 Remaining Tasks (T003-T010):**
- T003: Configure ESLint
- T004: Configure Prettier
- T005: Configure Tailwind custom theme
- T006: Configure TypeScript strict mode
- T007: ✅ Complete (env template created)
- T008: Configure Next.js settings
- T009: Setup Vitest
- T010: Setup Playwright

**Then Phase 2 - Foundational Infrastructure:**
- Database schema and migrations
- Docker Compose setup
- Authentication with NextAuth
- Base UI components
- Email infrastructure

---

## Troubleshooting

**Problem**: "Command not found: npx"
**Solution**: Install Node.js 20+ from https://nodejs.org/

**Problem**: "Directory not empty" error
**Solution**: The scripts handle this, but ensure you're in the correct directory

**Problem**: Prisma init fails
**Solution**: Ensure T001 completed first (package.json must exist)

---

## Full Documentation

- **Detailed Setup**: `SETUP_T001_T002.md`
- **Progress Report**: `PROGRESS_REPORT_T001_T002.md`
- **Execution Guide**: `EXECUTE_SETUP.md`
- **Implementation Plan**: `specs/001-cox-house-cup/plan.md`
- **Task List**: `specs/001-cox-house-cup/tasks.md`

---

**Ready to start? Run the one-command execution above!**
