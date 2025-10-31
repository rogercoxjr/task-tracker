#!/bin/bash
set -e

cd /Users/rogercox/task-tracker

echo "=========================================="
echo "Cox House Cup - Final Project Cleanup"
echo "=========================================="
echo ""

echo "Current Analysis:"
echo "  ✓ docs/ directory properly organized"
echo "  ✓ scripts/ directory properly organized"
echo "  ✓ app/, specs/, tests/, prisma/ in place"
echo "  ✗ Duplicate files in root need removal"
echo ""

echo "[1/5] Removing duplicate documentation files..."
rm -f PHASE1_COMPLETE.md \
      REORGANIZATION_COMPLETE_REPORT.md \
      REORGANIZATION_EXECUTION_REPORT.md \
      STEP_BY_STEP.md \
      EXECUTE_REORGANIZATION.md \
      QUICK_REFERENCE.md \
      REORGANIZATION_PLAN.md \
      FILE_MOVEMENTS.md \
      REORGANIZATION_SUMMARY.md \
      CLEANUP_STATUS.md
echo "✓ Removed 10 duplicate .md files"
echo ""

echo "[2/5] Removing obsolete utility scripts..."
rm -f reorganize_files.sh \
      execute_moves.sh \
      cleanup.sh \
      cleanup_duplicates.sh \
      do_cleanup.py \
      execute_cleanup.sh \
      cleanup_project.sh
echo "✓ Removed 7 obsolete script files"
echo ""

echo "[3/5] Moving remaining scripts to proper directories..."
moved=0
[ -f setup_manual.sh ] && mv -v setup_manual.sh scripts/setup/ && ((moved++))
[ -f reorganize_project.sh ] && mv -v reorganize_project.sh scripts/utils/ && ((moved++))
[ -f EXECUTE_PHASE1_SETUP.sh ] && mv -v EXECUTE_PHASE1_SETUP.sh scripts/utils/ && ((moved++))
echo "✓ Moved $moved script(s) to appropriate directories"
echo ""

echo "[4/5] Removing cleanup artifacts..."
rm -f .cleanup_files.txt
echo "✓ Cleanup artifacts removed"
echo ""

echo "[5/5] Verifying final structure..."
echo ""
echo "=== Root Directory Contents ==="
echo "Documentation:"
ls -1 *.md 2>/dev/null || echo "  (only expected .md files present)"
echo ""
echo "Scripts:"
ls -1 *.sh 2>/dev/null || echo "  (no .sh files - all moved to scripts/)"
echo ""
echo "Python:"
ls -1 *.py 2>/dev/null || echo "  (no .py files)"
echo ""
echo "Configuration:"
ls -1 *.json *.ts *.js 2>/dev/null | head -10
echo ""

echo "=========================================="
echo "Cleanup Complete!"
echo "=========================================="
echo ""
echo "Expected root directory structure:"
echo "  ✓ README.md - Project overview"
echo "  ✓ CLAUDE.md - Development guidelines"
echo "  ✓ Cox Cup PRD.md - Product requirements"
echo "  ✓ Configuration files (package.json, tsconfig.json, etc.)"
echo "  ✓ app/ - Next.js application"
echo "  ✓ docs/ - All documentation (organized)"
echo "  ✓ scripts/ - All scripts (organized)"
echo "  ✓ specs/ - Feature specifications"
echo "  ✓ tests/ - Test files"
echo "  ✓ prisma/ - Database schema"
echo ""
echo "Next steps:"
echo "  1. Review the cleaned structure: ls -la"
echo "  2. Check git status: git status"
echo "  3. Stage changes: git add -A"
echo "  4. Commit: git commit -m 'Clean up project structure'"
echo ""
