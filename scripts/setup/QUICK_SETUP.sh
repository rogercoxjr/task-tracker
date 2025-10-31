#!/bin/bash
# Quick Setup - Run this to execute all Phase 1 setup tasks

cd /Users/rogercox/task-tracker

echo "=========================================="
echo "Phase 1 Setup - Cox House Cup"
echo "=========================================="
echo ""
echo "This will:"
echo "  1. Initialize Next.js 14 project (3-5 min)"
echo "  2. Install core dependencies (2-3 min)"
echo "  3. Install test frameworks (5-10 min)"
echo ""
echo "Total time: 10-18 minutes"
echo ""
read -p "Press Enter to start, or Ctrl+C to cancel..."
echo ""

# Make scripts executable
chmod +x setup_t001.sh setup_t002.sh setup_t009_t010.sh

# Run all setup scripts
echo "Running T001: Initialize Next.js..."
./setup_t001.sh || exit 1

echo ""
echo "Running T002: Install core dependencies..."
./setup_t002.sh || exit 1

echo ""
echo "Running T009-T010: Install test frameworks..."
./setup_t009_t010.sh || exit 1

echo ""
echo "=========================================="
echo "SETUP COMPLETE!"
echo "=========================================="
echo ""
echo "Next steps:"
echo "  1. Add test scripts to package.json (see START_HERE.md)"
echo "  2. Run: npm run build"
echo "  3. Run: npm test"
echo ""
echo "Files created:"
ls -ld app/ prisma/ tests/ package.json .env 2>/dev/null
echo ""
