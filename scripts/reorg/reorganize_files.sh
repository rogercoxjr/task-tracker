#!/bin/bash

cd /Users/rogercox/task-tracker

echo "Creating additional directories..."
mkdir -p docs/planning
echo "✓ Created docs/planning"

echo ""
echo "Moving documentation files to docs/reports/..."
mv PHASE1_COMPLETE.md docs/reports/ 2>/dev/null && echo "✓ Moved PHASE1_COMPLETE.md" || echo "✗ PHASE1_COMPLETE.md not found"
mv REORGANIZATION_COMPLETE_REPORT.md docs/reports/ 2>/dev/null && echo "✓ Moved REORGANIZATION_COMPLETE_REPORT.md" || echo "✗ REORGANIZATION_COMPLETE_REPORT.md not found"

echo ""
echo "Moving documentation files to docs/setup/..."
mv STEP_BY_STEP.md docs/setup/ 2>/dev/null && echo "✓ Moved STEP_BY_STEP.md" || echo "✗ STEP_BY_STEP.md not found"
mv EXECUTE_REORGANIZATION.md docs/setup/ 2>/dev/null && echo "✓ Moved EXECUTE_REORGANIZATION.md" || echo "✗ EXECUTE_REORGANIZATION.md not found"
mv QUICK_REFERENCE.md docs/setup/ 2>/dev/null && echo "✓ Moved QUICK_REFERENCE.md" || echo "✗ QUICK_REFERENCE.md not found"

echo ""
echo "Moving documentation files to docs/planning/..."
mv REORGANIZATION_PLAN.md docs/planning/ 2>/dev/null && echo "✓ Moved REORGANIZATION_PLAN.md" || echo "✗ REORGANIZATION_PLAN.md not found"
mv FILE_MOVEMENTS.md docs/planning/ 2>/dev/null && echo "✓ Moved FILE_MOVEMENTS.md" || echo "✗ FILE_MOVEMENTS.md not found"
mv REORGANIZATION_SUMMARY.md docs/planning/ 2>/dev/null && echo "✓ Moved REORGANIZATION_SUMMARY.md" || echo "✗ REORGANIZATION_SUMMARY.md not found"

echo ""
echo "Moving script files to scripts/setup/..."
mv setup_manual.sh scripts/setup/ 2>/dev/null && echo "✓ Moved setup_manual.sh" || echo "✗ setup_manual.sh not found"

echo ""
echo "Moving script files to scripts/utils/..."
mv reorganize_project.sh scripts/utils/ 2>/dev/null && echo "✓ Moved reorganize_project.sh" || echo "✗ reorganize_project.sh not found"
mv EXECUTE_PHASE1_SETUP.sh scripts/utils/ 2>/dev/null && echo "✓ Moved EXECUTE_PHASE1_SETUP.sh" || echo "✗ EXECUTE_PHASE1_SETUP.sh not found"

echo ""
echo "==================================="
echo "File organization complete!"
echo "==================================="
