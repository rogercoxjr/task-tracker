#!/bin/bash

cd /Users/rogercox/task-tracker

# Remove documentation files (now in docs/)
rm -f PHASE1_COMPLETE.md
rm -f REORGANIZATION_COMPLETE_REPORT.md
rm -f STEP_BY_STEP.md
rm -f EXECUTE_REORGANIZATION.md
rm -f QUICK_REFERENCE.md
rm -f REORGANIZATION_PLAN.md
rm -f FILE_MOVEMENTS.md
rm -f REORGANIZATION_SUMMARY.md
rm -f REORGANIZATION_EXECUTION_REPORT.md

# Remove scripts (now in scripts/)
rm -f setup_manual.sh
rm -f reorganize_project.sh
rm -f EXECUTE_PHASE1_SETUP.sh
rm -f reorganize_files.sh
rm -f execute_moves.sh

# Verify cleanup
echo "Remaining .md files in root:"
ls -1 *.md 2>/dev/null || echo "None"

echo ""
echo "Remaining .sh files in root:"
ls -1 *.sh 2>/dev/null || echo "None"

echo ""
echo "Cleanup complete!"
