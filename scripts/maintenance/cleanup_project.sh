#!/bin/bash
set -e

cd /Users/rogercox/task-tracker

echo "=========================================="
echo "Project Cleanup - Removing Duplicates"
echo "=========================================="
echo ""

echo "[1/4] Removing duplicate documentation files from root..."
# These files already exist in docs/
rm -f PHASE1_COMPLETE.md
rm -f REORGANIZATION_COMPLETE_REPORT.md
rm -f REORGANIZATION_EXECUTION_REPORT.md
rm -f STEP_BY_STEP.md
rm -f EXECUTE_REORGANIZATION.md
rm -f QUICK_REFERENCE.md
rm -f REORGANIZATION_PLAN.md
rm -f FILE_MOVEMENTS.md
rm -f REORGANIZATION_SUMMARY.md
echo "✓ Duplicate documentation removed"
echo ""

echo "[2/4] Removing obsolete utility scripts..."
rm -f reorganize_files.sh
rm -f execute_moves.sh
rm -f cleanup.sh
rm -f cleanup_duplicates.sh
rm -f do_cleanup.py
rm -f execute_cleanup.sh
echo "✓ Obsolete scripts removed"
echo ""

echo "[3/4] Moving remaining scripts to proper locations..."
# Check if files exist before moving
[ -f setup_manual.sh ] && mv setup_manual.sh scripts/setup/ && echo "  → Moved setup_manual.sh to scripts/setup/"
[ -f reorganize_project.sh ] && mv reorganize_project.sh scripts/utils/ && echo "  → Moved reorganize_project.sh to scripts/utils/"
[ -f EXECUTE_PHASE1_SETUP.sh ] && mv EXECUTE_PHASE1_SETUP.sh scripts/utils/ && echo "  → Moved EXECUTE_PHASE1_SETUP.sh to scripts/utils/"
echo "✓ Scripts moved to appropriate directories"
echo ""

echo "[4/4] Removing cleanup status file..."
rm -f CLEANUP_STATUS.md
echo "✓ Cleanup status removed"
echo ""

echo "=========================================="
echo "Cleanup Complete!"
echo "=========================================="
echo ""
echo "Remaining files in root:"
echo ""
echo "=== Documentation (.md) ==="
ls -1 *.md 2>/dev/null || echo "  (none - clean!)"
echo ""
echo "=== Scripts (.sh) ==="
ls -1 *.sh 2>/dev/null || echo "  (none - clean!)"
echo ""
echo "=== Python (.py) ==="
ls -1 *.py 2>/dev/null || echo "  (none - clean!)"
echo ""

echo "Expected files in root:"
echo "  - README.md (project overview)"
echo "  - CLAUDE.md (development guidelines)"
echo "  - Cox Cup PRD.md (product requirements)"
echo "  - Configuration files (.json, .ts, .js, etc.)"
echo ""
