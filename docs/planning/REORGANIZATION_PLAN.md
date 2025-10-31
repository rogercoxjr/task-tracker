# Project Reorganization Plan

**Date**: 2025-10-30
**Status**: Ready to Execute

## Overview

This document outlines the reorganization of the task-tracker project into a clean, professional structure.

## Current State Analysis

### Files to Organize

**Documentation Files (root level):**
- SETUP_T001_T002.md
- TESTING_SETUP_T009_T010.md
- EXECUTE_SETUP.md
- EXECUTE_NOW.md
- RUN_SETUP_NOW.md
- README_SETUP.md
- START_HERE.md
- PROGRESS_REPORT_T001_T002.md
- VALIDATION_REPORT_T001_T010.md
- SETUP_SUMMARY.md

**Script Files (root level):**
- setup_t001.sh
- setup_t002.sh
- setup_t009_t010.sh
- validate_phase1.sh
- mark_tasks_complete.sh
- run_setup.sh
- execute_commands.sh
- run_commands.sh
- run_and_report.sh
- run_phase1_setup.sh
- execute_phase1_now.sh
- QUICK_SETUP.sh

**Files Staying in Root:**
- CLAUDE.md (project instructions)
- Cox Cup PRD.md (product requirements)
- .gitignore
- .env.example
- All config files (tsconfig.json, next.config.js, etc.)

## Target Structure

```
/Users/rogercox/task-tracker/
├── docs/                           # All documentation
│   ├── setup/                      # Setup guides
│   │   ├── SETUP_T001_T002.md
│   │   ├── TESTING_SETUP_T009_T010.md
│   │   ├── EXECUTE_SETUP.md
│   │   ├── EXECUTE_NOW.md
│   │   ├── RUN_SETUP_NOW.md
│   │   ├── README_SETUP.md
│   │   ├── START_HERE.md
│   │   └── QUICK_SETUP.sh
│   ├── reports/                    # Progress and validation reports
│   │   ├── PROGRESS_REPORT_T001_T002.md
│   │   ├── VALIDATION_REPORT_T001_T010.md
│   │   └── SETUP_SUMMARY.md
│   └── README.md                   # Documentation index
├── scripts/                        # All executable scripts
│   ├── setup/                      # Setup scripts
│   │   ├── setup_t001.sh
│   │   ├── setup_t002.sh
│   │   └── setup_t009_t010.sh
│   ├── utils/                      # Utility scripts
│   │   ├── validate_phase1.sh
│   │   ├── mark_tasks_complete.sh
│   │   ├── run_setup.sh
│   │   ├── execute_commands.sh
│   │   ├── run_commands.sh
│   │   ├── run_and_report.sh
│   │   ├── run_phase1_setup.sh
│   │   └── execute_phase1_now.sh
│   └── README.md                   # Scripts usage guide
├── README.md                       # Root project README
└── [existing directories remain unchanged]
```

## Execution Plan

### Step 1: Create Directories
```bash
mkdir -p docs/setup
mkdir -p docs/reports
mkdir -p scripts/setup
mkdir -p scripts/utils
```

### Step 2: Move Setup Documentation
```bash
mv SETUP_T001_T002.md docs/setup/
mv TESTING_SETUP_T009_T010.md docs/setup/
mv EXECUTE_SETUP.md docs/setup/
mv EXECUTE_NOW.md docs/setup/
mv RUN_SETUP_NOW.md docs/setup/
mv README_SETUP.md docs/setup/
mv START_HERE.md docs/setup/
mv QUICK_SETUP.sh docs/setup/
```

### Step 3: Move Reports
```bash
mv PROGRESS_REPORT_T001_T002.md docs/reports/
mv VALIDATION_REPORT_T001_T010.md docs/reports/
mv SETUP_SUMMARY.md docs/reports/
```

### Step 4: Move Setup Scripts
```bash
mv setup_t001.sh scripts/setup/
mv setup_t002.sh scripts/setup/
mv setup_t009_t010.sh scripts/setup/
```

### Step 5: Move Utility Scripts
```bash
mv validate_phase1.sh scripts/utils/
mv mark_tasks_complete.sh scripts/utils/
mv run_setup.sh scripts/utils/
mv execute_commands.sh scripts/utils/
mv run_commands.sh scripts/utils/
mv run_and_report.sh scripts/utils/
mv run_phase1_setup.sh scripts/utils/
mv execute_phase1_now.sh scripts/utils/
```

### Step 6: Set Permissions
```bash
chmod +x scripts/setup/*.sh
chmod +x scripts/utils/*.sh
chmod +x docs/setup/*.sh
```

### Step 7: Create README Files
- ✅ docs/README.md - Documentation index
- ✅ scripts/README.md - Scripts usage guide
- ✅ README.md - Root project overview

## Automated Execution

Run the reorganization script:

```bash
cd /Users/rogercox/task-tracker
chmod +x reorganize_project.sh
./reorganize_project.sh
```

## Verification Checklist

After reorganization, verify:

- [ ] All documentation files moved to docs/
- [ ] All scripts moved to scripts/
- [ ] README files created in docs/, scripts/, and root
- [ ] Scripts are executable (chmod +x applied)
- [ ] Root directory only contains:
  - Configuration files
  - CLAUDE.md
  - Cox Cup PRD.md
  - README.md
  - Directory folders (app/, docs/, scripts/, specs/, tests/, prisma/, etc.)
- [ ] No broken links in documentation
- [ ] Scripts still work from new locations

## Post-Reorganization

### Benefits
1. **Cleaner root directory** - Only essential files and config
2. **Better organization** - Logical grouping by purpose
3. **Easier navigation** - Clear directory structure
4. **Professional appearance** - Industry-standard layout
5. **Scalability** - Easy to add new docs and scripts

### Usage Changes

**Before:**
```bash
./setup_t001.sh
cat SETUP_T001_T002.md
```

**After:**
```bash
./scripts/setup/setup_t001.sh
cat docs/setup/SETUP_T001_T002.md
```

### Documentation Updates Needed

- ✅ Root README.md created with new structure
- ✅ docs/README.md created with documentation index
- ✅ scripts/README.md created with usage guide
- ⚠️ Any external links to old paths may need updating

## Rollback Plan

If needed, files can be moved back with:

```bash
mv docs/setup/* .
mv docs/reports/* .
mv scripts/setup/* .
mv scripts/utils/* .
rmdir docs/setup docs/reports docs scripts/setup scripts/utils docs scripts
```

## Notes

- All scripts use absolute paths, so they will work from new locations
- No code changes needed - only file movements
- Git will track these as renames (preserving history)
- The reorganize_project.sh script handles all movements safely

## Timeline

- **Planning**: 2025-10-30 (Complete)
- **README Creation**: 2025-10-30 (Complete)
- **Execution**: Ready to run reorganize_project.sh
- **Verification**: After script execution

## Questions & Answers

**Q: Will scripts still work after moving?**
A: Yes, all scripts use absolute paths (/Users/rogercox/task-tracker/...) so they work from any location.

**Q: What about git history?**
A: Git detects file renames and preserves history.

**Q: Can this be undone?**
A: Yes, see Rollback Plan above.

**Q: Will this break anything?**
A: No, only file locations change. All paths in scripts are absolute.

## Ready to Execute

To reorganize the project, run:

```bash
cd /Users/rogercox/task-tracker
chmod +x reorganize_project.sh
./reorganize_project.sh
```

The script will:
1. Create all necessary directories
2. Move files to their new locations
3. Set executable permissions
4. Report success or errors

After execution:
1. Review the output
2. Verify the new structure
3. Test that scripts still work
4. Commit changes to git
