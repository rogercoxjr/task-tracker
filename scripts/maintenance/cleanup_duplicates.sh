#!/bin/bash
set -e

cd /Users/rogercox/task-tracker

echo "=== Cleaning up duplicate files from root ==="

# Delete duplicate .md files from root
rm -fv PHASE1_COMPLETE.md
rm -fv REORGANIZATION_COMPLETE_REPORT.md
rm -fv REORGANIZATION_EXECUTION_REPORT.md
rm -fv STEP_BY_STEP.md
rm -fv EXECUTE_REORGANIZATION.md
rm -fv QUICK_REFERENCE.md
rm -fv REORGANIZATION_PLAN.md
rm -fv FILE_MOVEMENTS.md
rm -fv REORGANIZATION_SUMMARY.md

# Delete scripts from root and move to proper locations
if [ -f "setup_manual.sh" ]; then
  mv setup_manual.sh scripts/setup/ 2>/dev/null || rm -f setup_manual.sh
  echo "✓ Moved setup_manual.sh"
fi

if [ -f "reorganize_project.sh" ]; then
  mv reorganize_project.sh scripts/utils/ 2>/dev/null || rm -f reorganize_project.sh
  echo "✓ Moved reorganize_project.sh"
fi

if [ -f "EXECUTE_PHASE1_SETUP.sh" ]; then
  mv EXECUTE_PHASE1_SETUP.sh scripts/utils/ 2>/dev/null || rm -f EXECUTE_PHASE1_SETUP.sh
  echo "✓ Moved EXECUTE_PHASE1_SETUP.sh"
fi

# Delete other cleanup scripts from root
rm -fv reorganize_files.sh
rm -fv execute_moves.sh
rm -fv cleanup.sh

echo ""
echo "=== Remaining .md files in root ==="
if ls *.md 1>/dev/null 2>&1; then
  ls -1 *.md
else
  echo "Only essential files remain (README.md, CLAUDE.md, Cox Cup PRD.md)"
fi

echo ""
echo "=== Remaining .sh files in root ==="
if ls *.sh 1>/dev/null 2>&1; then
  ls -1 *.sh
else
  echo "No scripts in root"
fi

echo ""
echo "=== Cleanup complete! ==="
