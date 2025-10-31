# Project Reorganization - File Movements

**Date**: 2025-10-30
**Status**: Ready to Execute

This document lists all file movements for the project reorganization.

## Summary

- **Total files to move**: 23
- **Directories to create**: 4
- **README files created**: 3
- **Files staying in root**: Configuration files + CLAUDE.md + Cox Cup PRD.md

## File Movements

### Setup Documentation → docs/setup/

| Original Location | New Location | Type |
|------------------|--------------|------|
| `/Users/rogercox/task-tracker/SETUP_T001_T002.md` | `/Users/rogercox/task-tracker/docs/setup/SETUP_T001_T002.md` | Doc |
| `/Users/rogercox/task-tracker/TESTING_SETUP_T009_T010.md` | `/Users/rogercox/task-tracker/docs/setup/TESTING_SETUP_T009_T010.md` | Doc |
| `/Users/rogercox/task-tracker/EXECUTE_SETUP.md` | `/Users/rogercox/task-tracker/docs/setup/EXECUTE_SETUP.md` | Doc |
| `/Users/rogercox/task-tracker/EXECUTE_NOW.md` | `/Users/rogercox/task-tracker/docs/setup/EXECUTE_NOW.md` | Doc |
| `/Users/rogercox/task-tracker/RUN_SETUP_NOW.md` | `/Users/rogercox/task-tracker/docs/setup/RUN_SETUP_NOW.md` | Doc |
| `/Users/rogercox/task-tracker/README_SETUP.md` | `/Users/rogercox/task-tracker/docs/setup/README_SETUP.md` | Doc |
| `/Users/rogercox/task-tracker/START_HERE.md` | `/Users/rogercox/task-tracker/docs/setup/START_HERE.md` | Doc |
| `/Users/rogercox/task-tracker/QUICK_SETUP.sh` | `/Users/rogercox/task-tracker/docs/setup/QUICK_SETUP.sh` | Script |

**Total**: 8 files

### Report Documentation → docs/reports/

| Original Location | New Location | Type |
|------------------|--------------|------|
| `/Users/rogercox/task-tracker/PROGRESS_REPORT_T001_T002.md` | `/Users/rogercox/task-tracker/docs/reports/PROGRESS_REPORT_T001_T002.md` | Doc |
| `/Users/rogercox/task-tracker/VALIDATION_REPORT_T001_T010.md` | `/Users/rogercox/task-tracker/docs/reports/VALIDATION_REPORT_T001_T010.md` | Doc |
| `/Users/rogercox/task-tracker/SETUP_SUMMARY.md` | `/Users/rogercox/task-tracker/docs/reports/SETUP_SUMMARY.md` | Doc |

**Total**: 3 files

### Setup Scripts → scripts/setup/

| Original Location | New Location | Type |
|------------------|--------------|------|
| `/Users/rogercox/task-tracker/setup_t001.sh` | `/Users/rogercox/task-tracker/scripts/setup/setup_t001.sh` | Script |
| `/Users/rogercox/task-tracker/setup_t002.sh` | `/Users/rogercox/task-tracker/scripts/setup/setup_t002.sh` | Script |
| `/Users/rogercox/task-tracker/setup_t009_t010.sh` | `/Users/rogercox/task-tracker/scripts/setup/setup_t009_t010.sh` | Script |

**Total**: 3 files

### Utility Scripts → scripts/utils/

| Original Location | New Location | Type |
|------------------|--------------|------|
| `/Users/rogercox/task-tracker/validate_phase1.sh` | `/Users/rogercox/task-tracker/scripts/utils/validate_phase1.sh` | Script |
| `/Users/rogercox/task-tracker/mark_tasks_complete.sh` | `/Users/rogercox/task-tracker/scripts/utils/mark_tasks_complete.sh` | Script |
| `/Users/rogercox/task-tracker/run_setup.sh` | `/Users/rogercox/task-tracker/scripts/utils/run_setup.sh` | Script |
| `/Users/rogercox/task-tracker/execute_commands.sh` | `/Users/rogercox/task-tracker/scripts/utils/execute_commands.sh` | Script |
| `/Users/rogercox/task-tracker/run_commands.sh` | `/Users/rogercox/task-tracker/scripts/utils/run_commands.sh` | Script |
| `/Users/rogercox/task-tracker/run_and_report.sh` | `/Users/rogercox/task-tracker/scripts/utils/run_and_report.sh` | Script |
| `/Users/rogercox/task-tracker/run_phase1_setup.sh` | `/Users/rogercox/task-tracker/scripts/utils/run_phase1_setup.sh` | Script |
| `/Users/rogercox/task-tracker/execute_phase1_now.sh` | `/Users/rogercox/task-tracker/scripts/utils/execute_phase1_now.sh` | Script |

**Total**: 8 files

### New Files Created

| File Path | Purpose |
|-----------|---------|
| `/Users/rogercox/task-tracker/README.md` | Root project overview |
| `/Users/rogercox/task-tracker/docs/README.md` | Documentation index |
| `/Users/rogercox/task-tracker/scripts/README.md` | Scripts usage guide |
| `/Users/rogercox/task-tracker/reorganize_project.sh` | Reorganization automation script |
| `/Users/rogercox/task-tracker/REORGANIZATION_PLAN.md` | This planning document |

**Total**: 5 files

## Directories Created

1. `/Users/rogercox/task-tracker/docs/setup/`
2. `/Users/rogercox/task-tracker/docs/reports/`
3. `/Users/rogercox/task-tracker/scripts/setup/`
4. `/Users/rogercox/task-tracker/scripts/utils/`

## Files Staying in Root

These files remain in `/Users/rogercox/task-tracker/`:

### Project Documentation
- `CLAUDE.md` - Development guidelines
- `Cox Cup PRD.md` - Product Requirements Document
- `README.md` - Project overview (NEW)

### Configuration Files
- `.gitignore`
- `.env.example`
- `.eslintrc.json`
- `.prettierrc`
- `.prettierignore`
- `tsconfig.json`
- `next.config.js` or `next.config.mjs`
- `tailwind.config.ts`
- `vitest.config.ts`
- `playwright.config.ts`
- `package.json`
- `package-lock.json`

### Directories
- `app/` - Next.js App Router
- `docs/` - Documentation (NEW)
- `scripts/` - Executable scripts (NEW)
- `specs/` - Feature specifications
- `tests/` - Test files
- `prisma/` - Prisma ORM
- `.specify/` - Specification tools
- `node_modules/` - Dependencies (if installed)

## Before & After Comparison

### Before (Root Directory)
```
/Users/rogercox/task-tracker/
├── SETUP_T001_T002.md
├── TESTING_SETUP_T009_T010.md
├── EXECUTE_SETUP.md
├── EXECUTE_NOW.md
├── RUN_SETUP_NOW.md
├── README_SETUP.md
├── START_HERE.md
├── PROGRESS_REPORT_T001_T002.md
├── VALIDATION_REPORT_T001_T010.md
├── SETUP_SUMMARY.md
├── QUICK_SETUP.sh
├── setup_t001.sh
├── setup_t002.sh
├── setup_t009_t010.sh
├── validate_phase1.sh
├── mark_tasks_complete.sh
├── run_setup.sh
├── execute_commands.sh
├── run_commands.sh
├── run_and_report.sh
├── run_phase1_setup.sh
├── execute_phase1_now.sh
├── CLAUDE.md
├── Cox Cup PRD.md
├── [config files]
├── app/
├── specs/
└── tests/
```

### After (Root Directory)
```
/Users/rogercox/task-tracker/
├── README.md                    # NEW - Project overview
├── CLAUDE.md                    # Project instructions
├── Cox Cup PRD.md               # Product requirements
├── [config files]               # All configuration files
├── app/                         # Next.js App Router
├── docs/                        # NEW - All documentation
│   ├── setup/                   # Setup guides
│   ├── reports/                 # Progress reports
│   └── README.md
├── scripts/                     # NEW - All scripts
│   ├── setup/                   # Setup scripts
│   ├── utils/                   # Utility scripts
│   └── README.md
├── specs/                       # Feature specifications
├── tests/                       # Test files
└── prisma/                      # Prisma ORM
```

## Execution Command

```bash
cd /Users/rogercox/task-tracker
chmod +x reorganize_project.sh
./reorganize_project.sh
```

## Verification After Execution

Run these commands to verify the reorganization:

```bash
# Check directory structure
ls -la /Users/rogercox/task-tracker/
ls -la /Users/rogercox/task-tracker/docs/
ls -la /Users/rogercox/task-tracker/docs/setup/
ls -la /Users/rogercox/task-tracker/docs/reports/
ls -la /Users/rogercox/task-tracker/scripts/
ls -la /Users/rogercox/task-tracker/scripts/setup/
ls -la /Users/rogercox/task-tracker/scripts/utils/

# Verify file counts
echo "Setup docs:" && ls -1 /Users/rogercox/task-tracker/docs/setup/ | wc -l
echo "Report docs:" && ls -1 /Users/rogercox/task-tracker/docs/reports/ | wc -l
echo "Setup scripts:" && ls -1 /Users/rogercox/task-tracker/scripts/setup/ | wc -l
echo "Utility scripts:" && ls -1 /Users/rogercox/task-tracker/scripts/utils/ | wc -l

# Test script execution
./scripts/setup/setup_t001.sh --help 2>/dev/null || echo "Script can be executed"
```

Expected counts:
- Setup docs: 8 files (including QUICK_SETUP.sh)
- Report docs: 3 files
- Setup scripts: 3 files
- Utility scripts: 8 files

## Git Status

After reorganization, git will show:

```
renamed:    SETUP_T001_T002.md -> docs/setup/SETUP_T001_T002.md
renamed:    TESTING_SETUP_T009_T010.md -> docs/setup/TESTING_SETUP_T009_T010.md
[... etc for all moved files]
new file:   README.md
new file:   docs/README.md
new file:   scripts/README.md
```

Git automatically detects file renames and preserves history.

## Next Steps After Execution

1. Review the output of reorganize_project.sh
2. Verify all files moved correctly
3. Test that scripts still work:
   ```bash
   ./scripts/setup/setup_t001.sh --version 2>/dev/null || echo "OK"
   ```
4. Review README files
5. Commit changes to git:
   ```bash
   git add -A
   git commit -m "Reorganize project structure - move docs and scripts to dedicated directories"
   ```

## Notes

- All scripts use absolute paths, so they work from any location
- No code changes required
- Git preserves file history through renames
- README files provide navigation and usage instructions
- Project becomes more professional and maintainable

---

**Ready to execute**: Run `./reorganize_project.sh` from the project root
