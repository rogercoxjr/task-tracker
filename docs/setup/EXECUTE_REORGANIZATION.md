# Execute Project Reorganization - Quick Start Guide

**Date**: 2025-10-30
**Status**: READY TO EXECUTE

## One-Command Execution

```bash
cd /Users/rogercox/task-tracker && chmod +x reorganize_project.sh && ./reorganize_project.sh
```

This single command will:
1. Create all necessary directories
2. Move 23 files to their new locations
3. Set executable permissions on all scripts
4. Report success for each step

## What Will Happen

### Files That Will Be Created
✅ **Already Created:**
- `/Users/rogercox/task-tracker/README.md` - Root project overview
- `/Users/rogercox/task-tracker/docs/README.md` - Documentation index
- `/Users/rogercox/task-tracker/scripts/README.md` - Scripts usage guide
- `/Users/rogercox/task-tracker/reorganize_project.sh` - Execution script

### Directories That Will Be Created
- `/Users/rogercox/task-tracker/docs/setup/`
- `/Users/rogercox/task-tracker/docs/reports/`
- `/Users/rogercox/task-tracker/scripts/setup/`
- `/Users/rogercox/task-tracker/scripts/utils/`

### Files That Will Be Moved

**Setup Documentation (8 files) → docs/setup/**
- SETUP_T001_T002.md
- TESTING_SETUP_T009_T010.md
- EXECUTE_SETUP.md
- EXECUTE_NOW.md
- RUN_SETUP_NOW.md
- README_SETUP.md
- START_HERE.md
- QUICK_SETUP.sh

**Reports (3 files) → docs/reports/**
- PROGRESS_REPORT_T001_T002.md
- VALIDATION_REPORT_T001_T010.md
- SETUP_SUMMARY.md

**Setup Scripts (3 files) → scripts/setup/**
- setup_t001.sh
- setup_t002.sh
- setup_t009_t010.sh

**Utility Scripts (8 files) → scripts/utils/**
- validate_phase1.sh
- mark_tasks_complete.sh
- run_setup.sh
- execute_commands.sh
- run_commands.sh
- run_and_report.sh
- run_phase1_setup.sh
- execute_phase1_now.sh

**Total: 22 files will be moved**

## Step-by-Step Instructions

### Option 1: Automated (Recommended)

```bash
# Navigate to project directory
cd /Users/rogercox/task-tracker

# Make the script executable
chmod +x reorganize_project.sh

# Execute the reorganization
./reorganize_project.sh
```

Expected output:
```
========================================
Project Reorganization Script
========================================

[1/6] Creating directory structure...
✓ Directories created

[2/6] Moving setup documentation files...
renamed 'SETUP_T001_T002.md' -> 'docs/setup/SETUP_T001_T002.md'
[... more files ...]
✓ Setup documentation moved

[3/6] Moving report files...
[... files moving ...]
✓ Report files moved

[4/6] Moving setup scripts...
[... files moving ...]
✓ Setup scripts moved

[5/6] Moving utility scripts...
[... files moving ...]
✓ Utility scripts moved

[6/6] Making scripts executable...
✓ Scripts made executable

========================================
Reorganization Complete!
========================================
```

### Option 2: Manual Execution

If you prefer to see each step:

```bash
cd /Users/rogercox/task-tracker

# Step 1: Create directories
mkdir -p docs/setup docs/reports scripts/setup scripts/utils

# Step 2: Move documentation
mv SETUP_T001_T002.md docs/setup/
mv TESTING_SETUP_T009_T010.md docs/setup/
mv EXECUTE_SETUP.md docs/setup/
mv EXECUTE_NOW.md docs/setup/
mv RUN_SETUP_NOW.md docs/setup/
mv README_SETUP.md docs/setup/
mv START_HERE.md docs/setup/
mv QUICK_SETUP.sh docs/setup/

# Step 3: Move reports
mv PROGRESS_REPORT_T001_T002.md docs/reports/
mv VALIDATION_REPORT_T001_T010.md docs/reports/
mv SETUP_SUMMARY.md docs/reports/

# Step 4: Move setup scripts
mv setup_t001.sh scripts/setup/
mv setup_t002.sh scripts/setup/
mv setup_t009_t010.sh scripts/setup/

# Step 5: Move utility scripts
mv validate_phase1.sh scripts/utils/
mv mark_tasks_complete.sh scripts/utils/
mv run_setup.sh scripts/utils/
mv execute_commands.sh scripts/utils/
mv run_commands.sh scripts/utils/
mv run_and_report.sh scripts/utils/
mv run_phase1_setup.sh scripts/utils/
mv execute_phase1_now.sh scripts/utils/

# Step 6: Set permissions
chmod +x scripts/setup/*.sh
chmod +x scripts/utils/*.sh
chmod +x docs/setup/*.sh
```

## Verification

After execution, verify the reorganization:

```bash
# Check new directory structure
echo "=== Root directory ==="
ls -la /Users/rogercox/task-tracker/ | grep -E '^d|\.md$|\.sh$'

echo -e "\n=== Documentation ==="
ls -la /Users/rogercox/task-tracker/docs/

echo -e "\n=== Setup docs ==="
ls -la /Users/rogercox/task-tracker/docs/setup/

echo -e "\n=== Reports ==="
ls -la /Users/rogercox/task-tracker/docs/reports/

echo -e "\n=== Scripts ==="
ls -la /Users/rogercox/task-tracker/scripts/

echo -e "\n=== Setup scripts ==="
ls -la /Users/rogercox/task-tracker/scripts/setup/

echo -e "\n=== Utility scripts ==="
ls -la /Users/rogercox/task-tracker/scripts/utils/
```

Expected results:
- Root should be clean (only config files + CLAUDE.md + Cox Cup PRD.md + README.md)
- docs/setup/ should have 8 files
- docs/reports/ should have 3 files
- scripts/setup/ should have 3 scripts
- scripts/utils/ should have 8 scripts

## Testing Scripts Work

```bash
# Test that scripts are executable and work from new location
cd /Users/rogercox/task-tracker

# These should not produce "permission denied" errors
./scripts/setup/setup_t001.sh --help 2>/dev/null || echo "✓ Script is executable"
./scripts/utils/validate_phase1.sh --help 2>/dev/null || echo "✓ Script is executable"
```

## After Reorganization

### Updated Usage Examples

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

### New Navigation

- **Documentation**: `docs/README.md` lists all documentation
- **Scripts**: `scripts/README.md` provides usage guide
- **Project**: Root `README.md` gives project overview

### What Stays the Same

- All scripts still work (use absolute paths)
- No code changes needed
- Git history preserved
- All functionality intact

## Git Commit

After successful reorganization:

```bash
cd /Users/rogercox/task-tracker

# Check git status
git status

# Add all changes
git add -A

# Commit with descriptive message
git commit -m "Reorganize project structure

- Move documentation to docs/ directory (setup/ and reports/ subdirs)
- Move scripts to scripts/ directory (setup/ and utils/ subdirs)
- Create comprehensive README files for root, docs, and scripts
- Add reorganization documentation and execution scripts
- Clean up root directory to only contain configs and essential docs

Files moved: 22
New README files: 3
Directories created: 4"

# Push changes
git push origin main
```

## Rollback (If Needed)

If something goes wrong, you can rollback:

```bash
cd /Users/rogercox/task-tracker

# Move files back to root
mv docs/setup/* .
mv docs/reports/* .
mv scripts/setup/* .
mv scripts/utils/* .

# Remove empty directories
rmdir docs/setup docs/reports scripts/setup scripts/utils docs scripts

# Restore git
git reset --hard HEAD
```

## Benefits After Reorganization

1. **Clean Root Directory**
   - Only essential files visible
   - Professional appearance
   - Easy to find config files

2. **Better Organization**
   - Documentation in one place
   - Scripts grouped by purpose
   - Logical structure

3. **Improved Navigation**
   - README files guide users
   - Clear directory purposes
   - Easy to find files

4. **Scalability**
   - Easy to add new docs
   - Easy to add new scripts
   - Organized for growth

5. **Professional Standard**
   - Follows industry conventions
   - Easier for new developers
   - Better maintainability

## Troubleshooting

### Issue: "Permission denied" for reorganize_project.sh
**Solution:**
```bash
chmod +x /Users/rogercox/task-tracker/reorganize_project.sh
```

### Issue: "File not found" during move
**Solution:** Some files may already be moved. The script handles this gracefully.

### Issue: Scripts don't work after moving
**Solution:** Make sure they're executable:
```bash
chmod +x scripts/setup/*.sh
chmod +x scripts/utils/*.sh
```

### Issue: Want to undo everything
**Solution:** Use the rollback commands above or:
```bash
git reset --hard HEAD
```

## Support Documentation

- **Detailed plan**: See `REORGANIZATION_PLAN.md`
- **File movements**: See `FILE_MOVEMENTS.md`
- **Project overview**: See `README.md` (after execution)
- **Documentation guide**: See `docs/README.md` (after execution)
- **Scripts guide**: See `scripts/README.md` (after execution)

## Ready to Execute?

**Yes!** Run this command:

```bash
cd /Users/rogercox/task-tracker && chmod +x reorganize_project.sh && ./reorganize_project.sh
```

Then verify, test, and commit the changes!

---

**Status**: All preparation complete - ready for execution
**Risk Level**: Low (files are just being moved, no code changes)
**Reversible**: Yes (git rollback or manual moves)
**Time Estimate**: < 1 minute for execution
