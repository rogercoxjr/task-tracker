#!/bin/bash
set -e

cd /Users/rogercox/task-tracker

echo "Creating docs/planning directory..."
mkdir -p docs/planning

echo "Moving files to docs/reports/..."
mv PHASE1_COMPLETE.md docs/reports/
mv REORGANIZATION_COMPLETE_REPORT.md docs/reports/

echo "Moving files to docs/setup/..."
mv STEP_BY_STEP.md docs/setup/
mv EXECUTE_REORGANIZATION.md docs/setup/
mv QUICK_REFERENCE.md docs/setup/

echo "Moving files to docs/planning/..."
mv REORGANIZATION_PLAN.md docs/planning/
mv FILE_MOVEMENTS.md docs/planning/
mv REORGANIZATION_SUMMARY.md docs/planning/

echo "Moving files to scripts/setup/..."
mv setup_manual.sh scripts/setup/

echo "Moving files to scripts/utils/..."
mv reorganize_project.sh scripts/utils/
mv EXECUTE_PHASE1_SETUP.sh scripts/utils/

echo "Done!"
