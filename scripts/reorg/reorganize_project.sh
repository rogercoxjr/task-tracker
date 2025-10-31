#!/bin/bash

# Project Reorganization Script
# This script organizes the task-tracker project into a clean, professional structure

set -e  # Exit on error

BASE_DIR="/Users/rogercox/task-tracker"
cd "$BASE_DIR"

echo "========================================"
echo "Project Reorganization Script"
echo "========================================"
echo ""

# Step 1: Create directory structure
echo "[1/6] Creating directory structure..."
mkdir -p docs/setup
mkdir -p docs/reports
mkdir -p scripts/setup
mkdir -p scripts/utils
echo "✓ Directories created"
echo ""

# Step 2: Move setup documentation files
echo "[2/6] Moving setup documentation files..."
mv -v SETUP_T001_T002.md docs/setup/ 2>/dev/null || echo "  - SETUP_T001_T002.md already moved or not found"
mv -v TESTING_SETUP_T009_T010.md docs/setup/ 2>/dev/null || echo "  - TESTING_SETUP_T009_T010.md already moved or not found"
mv -v EXECUTE_SETUP.md docs/setup/ 2>/dev/null || echo "  - EXECUTE_SETUP.md already moved or not found"
mv -v EXECUTE_NOW.md docs/setup/ 2>/dev/null || echo "  - EXECUTE_NOW.md already moved or not found"
mv -v RUN_SETUP_NOW.md docs/setup/ 2>/dev/null || echo "  - RUN_SETUP_NOW.md already moved or not found"
mv -v README_SETUP.md docs/setup/ 2>/dev/null || echo "  - README_SETUP.md already moved or not found"
mv -v START_HERE.md docs/setup/ 2>/dev/null || echo "  - START_HERE.md already moved or not found"
mv -v QUICK_SETUP.sh docs/setup/ 2>/dev/null || echo "  - QUICK_SETUP.sh already moved or not found"
echo "✓ Setup documentation moved"
echo ""

# Step 3: Move report files
echo "[3/6] Moving report files..."
mv -v PROGRESS_REPORT_T001_T002.md docs/reports/ 2>/dev/null || echo "  - PROGRESS_REPORT_T001_T002.md already moved or not found"
mv -v VALIDATION_REPORT_T001_T010.md docs/reports/ 2>/dev/null || echo "  - VALIDATION_REPORT_T001_T010.md already moved or not found"
mv -v SETUP_SUMMARY.md docs/reports/ 2>/dev/null || echo "  - SETUP_SUMMARY.md already moved or not found"
echo "✓ Report files moved"
echo ""

# Step 4: Move setup scripts
echo "[4/6] Moving setup scripts..."
mv -v setup_t001.sh scripts/setup/ 2>/dev/null || echo "  - setup_t001.sh already moved or not found"
mv -v setup_t002.sh scripts/setup/ 2>/dev/null || echo "  - setup_t002.sh already moved or not found"
mv -v setup_t009_t010.sh scripts/setup/ 2>/dev/null || echo "  - setup_t009_t010.sh already moved or not found"
echo "✓ Setup scripts moved"
echo ""

# Step 5: Move utility scripts
echo "[5/6] Moving utility scripts..."
mv -v validate_phase1.sh scripts/utils/ 2>/dev/null || echo "  - validate_phase1.sh already moved or not found"
mv -v mark_tasks_complete.sh scripts/utils/ 2>/dev/null || echo "  - mark_tasks_complete.sh already moved or not found"
mv -v run_setup.sh scripts/utils/ 2>/dev/null || echo "  - run_setup.sh already moved or not found"
mv -v execute_commands.sh scripts/utils/ 2>/dev/null || echo "  - execute_commands.sh already moved or not found"
mv -v run_commands.sh scripts/utils/ 2>/dev/null || echo "  - run_commands.sh already moved or not found"
mv -v run_and_report.sh scripts/utils/ 2>/dev/null || echo "  - run_and_report.sh already moved or not found"
mv -v run_phase1_setup.sh scripts/utils/ 2>/dev/null || echo "  - run_phase1_setup.sh already moved or not found"
mv -v execute_phase1_now.sh scripts/utils/ 2>/dev/null || echo "  - execute_phase1_now.sh already moved or not found"
echo "✓ Utility scripts moved"
echo ""

# Step 6: Make all scripts executable
echo "[6/6] Making scripts executable..."
chmod +x scripts/setup/*.sh 2>/dev/null || echo "  - No setup scripts to make executable"
chmod +x scripts/utils/*.sh 2>/dev/null || echo "  - No utility scripts to make executable"
chmod +x docs/setup/*.sh 2>/dev/null || echo "  - No doc scripts to make executable"
echo "✓ Scripts made executable"
echo ""

echo "========================================"
echo "Reorganization Complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Review the new structure"
echo "2. Create README files for documentation"
echo "3. Update any hardcoded paths in scripts"
echo ""
