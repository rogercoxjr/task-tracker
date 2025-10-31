#!/bin/bash
set -e

cd /Users/rogercox/task-tracker

echo "======================================"
echo "Step 1: Make scripts executable"
echo "======================================"
chmod +x setup_t001.sh setup_t002.sh setup_t009_t010.sh

echo ""
echo "======================================"
echo "Step 2: Execute T001"
echo "======================================"
./setup_t001.sh

echo ""
echo "======================================"
echo "Step 3: Execute T002"
echo "======================================"
./setup_t002.sh

echo ""
echo "======================================"
echo "Step 4: Execute T009-T010"
echo "======================================"
./setup_t009_t010.sh

echo ""
echo "======================================"
echo "PHASE 1 SETUP COMPLETE"
echo "======================================"
echo "Verification:"
ls -la package.json app/ prisma/ tests/ 2>&1
echo ""
echo "Next: Add test scripts to package.json"
