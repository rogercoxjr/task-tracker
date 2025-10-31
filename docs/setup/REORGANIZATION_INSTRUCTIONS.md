# Project Reorganization Instructions

## Overview

I've created an intelligent reorganization script that will organize your task-tracker project according to Next.js 14 + TypeScript best practices as outlined in CLAUDE.md.

## Current Issues

1. ❌ Missing `src/` directory structure
2. ❌ Documentation files scattered in root
3. ❌ Script files cluttering root directory
4. ❌ Temporary files need cleanup
5. ✅ Good foundation exists (app/, docs/, scripts/, tests/, prisma/)

## What the Reorganization Will Do

### 1. Create src/ Directory Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components (Button, Input, Modal)
│   ├── layout/       # Layout components (Navigation, Header)
│   ├── auth/         # Authentication components (LoginForm, RoleGuard)
│   ├── tasks/        # Task-related components
│   ├── sprints/      # Sprint/competition components
│   ├── points/       # Points and leaderboard components
│   └── audit/        # Audit log components
├── lib/              # Utilities (errors, validators, tokens, RBAC)
├── services/         # Business logic (TaskService, SprintService, etc.)
├── types/            # TypeScript type definitions
└── templates/
    └── email/        # Email templates
```

### 2. Organize Documentation

Move all root-level docs to appropriate subdirectories:
- `docs/planning/` - Planning documents
- `docs/reports/` - Status reports
- `docs/setup/` - Setup instructions

### 3. Organize Scripts

Move all root-level scripts to:
- `scripts/utils/` - Utility scripts
- `scripts/setup/` - Setup scripts

### 4. Clean Up

Remove temporary files like `.cleanup_files.txt`

## Final Project Structure

```
task-tracker/
├── app/                    # Next.js 14 App Router
│   ├── (auth)/            # Auth routes (future)
│   ├── (dashboard)/       # Dashboard routes (future)
│   ├── api/               # API routes (future)
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── src/                    # ⭐ NEW - Source code
│   ├── components/        # React components
│   ├── lib/              # Utilities
│   ├── services/         # Business logic
│   ├── types/            # TypeScript types
│   └── templates/        # Email templates
├── prisma/
│   └── schema.prisma
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── docs/                  # ⭐ Organized documentation
│   ├── planning/
│   ├── reports/
│   └── setup/
├── scripts/               # ⭐ Organized scripts
│   ├── setup/
│   └── utils/
├── specs/
│   └── 001-cox-house-cup/
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
├── vitest.config.ts
├── playwright.config.ts
└── README.md
```

## How to Execute

### Step 1: Run the Reorganization Script

```bash
cd /Users/rogercox/task-tracker
chmod +x reorganize_intelligent.sh
./reorganize_intelligent.sh
```

The script will:
- ✅ Create all necessary directories
- ✅ Move files to appropriate locations
- ✅ Create README files in key directories
- ✅ Clean up temporary files
- ✅ Show final structure

### Step 2: Verify the Changes

```bash
# Check what changed
git status

# View the new structure
tree -L 3 -I 'node_modules|.git' --dirsfirst
# or if tree is not installed:
ls -la src/
ls -la docs/
ls -la scripts/
```

### Step 3: Test Everything Still Works

```bash
# Run linting
npm run lint

# Run tests
npm test

# Build the project
npm run build
```

### Step 4: Commit the Changes

```bash
git add -A
git commit -m "refactor: reorganize project structure with src/ directory

- Create src/ directory with components, lib, services, types
- Move documentation files to docs/ subdirectories
- Move scripts to scripts/ subdirectories
- Add README files to key directories
- Update .gitignore for temporary files
- Align structure with Next.js 14 + TypeScript best practices"
```

## Benefits of This Structure

1. **Clear Separation**: Frontend (app/), business logic (src/services/), utilities (src/lib/)
2. **Scalability**: Easy to find and add new components, services, and utilities
3. **Best Practices**: Follows Next.js 14 App Router conventions
4. **Clean Root**: Only essential config files in root
5. **Type Safety**: Centralized TypeScript definitions in src/types/
6. **Testability**: Tests organized alongside implementation

## What's Next (After Reorganization)

Ready to start implementing Phase 2 tasks:
- T011: Define Prisma schema ✅ (already exists)
- T019-T023: Implement core utilities in `src/lib/`
- T025: Create User model methods in `src/models/` (or `src/services/`)
- T030: Create email service in `src/services/`
- T032-T037: Create base UI components in `src/components/ui/`

## Troubleshooting

### If the script fails:
1. Check file permissions: `ls -la reorganize_intelligent.sh`
2. Ensure you're in the project root: `pwd` should show `/Users/rogercox/task-tracker`
3. Check for file conflicts: `git status`

### If you want to undo:
```bash
git reset --hard  # ⚠️ WARNING: This discards ALL uncommitted changes
```

### If you want to see what will change first:
```bash
# Dry run - see what the script will do
cat reorganize_intelligent.sh
```

## Notes

- ✅ The script uses `mv -f` to force moves and avoid conflicts
- ✅ Uses conditional checks `[ -f "file" ]` to only move existing files
- ✅ Preserves README.md in root (standard practice)
- ✅ Creates helpful README files in src/ subdirectories
- ✅ Updated .gitignore to exclude temporary files

---

**Status**: Ready to execute
**Estimated time**: < 1 minute
**Risk level**: Low (can be reverted with git)
**Impact**: High (proper project structure enables all future development)
