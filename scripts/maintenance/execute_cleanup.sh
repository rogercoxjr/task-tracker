#!/bin/bash
set -e

cd /Users/rogercox/task-tracker

echo "=== Starting cleanup of duplicate files ==="

# Delete duplicate .md files
for file in PHASE1_COMPLETE.md REORGANIZATION_COMPLETE_REPORT.md REORGANIZATION_EXECUTION_REPORT.md STEP_BY_STEP.md EXECUTE_REORGANIZATION.md QUICK_REFERENCE.md REORGANIZATION_PLAN.md FILE_MOVEMENTS.md REORGANIZATION_SUMMARY.md; do
  if [ -f "$file" ]; then
    rm "$file"
    echo "✓ Deleted $file"
  fi
done

# Delete utility scripts
for file in reorganize_files.sh execute_moves.sh cleanup.sh cleanup_duplicates.sh do_cleanup.py; do
  if [ -f "$file" ]; then
    rm "$file"
    echo "✓ Deleted $file"
  fi
done

# Move scripts to proper locations
mkdir -p scripts/setup scripts/utils

if [ -f "setup_manual.sh" ]; then
  mv setup_manual.sh scripts/setup/
  echo "✓ Moved setup_manual.sh to scripts/setup/"
fi

if [ -f "reorganize_project.sh" ]; then
  mv reorganize_project.sh scripts/utils/
  echo "✓ Moved reorganize_project.sh to scripts/utils/"
fi

if [ -f "EXECUTE_PHASE1_SETUP.sh" ]; then
  mv EXECUTE_PHASE1_SETUP.sh scripts/utils/
  echo "✓ Moved EXECUTE_PHASE1_SETUP.sh to scripts/utils/"
fi

echo ""
echo "=== Files remaining in root directory ==="
echo ""
echo "Essential markdown files:"
ls -1 *.md 2>/dev/null || echo "  (None found)"

echo ""
echo "Shell scripts:"
ls -1 *.sh 2>/dev/null || echo "  (None found)"

echo ""
echo "=== Cleanup complete! ==="
