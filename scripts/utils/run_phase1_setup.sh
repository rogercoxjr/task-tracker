#!/bin/bash
set -e

# Phase 1 Setup Execution Script
# This script runs all Phase 1 setup tasks (T001-T010)

PROJECT_ROOT="/Users/rogercox/task-tracker"
cd "$PROJECT_ROOT"

echo "=========================================="
echo "Phase 1 Setup - Cox House Cup Project"
echo "=========================================="
echo ""
echo "Project Root: $PROJECT_ROOT"
echo "Date: $(date)"
echo ""

# Step 1: Make scripts executable
echo "=========================================="
echo "Step 1: Making setup scripts executable"
echo "=========================================="
chmod +x setup_t001.sh setup_t002.sh setup_t009_t010.sh
echo "✓ Scripts are now executable"
ls -la *.sh | grep setup_
echo ""

# Step 2: Execute T001 - Initialize Next.js 14
echo "=========================================="
echo "Step 2: Execute T001 - Initialize Next.js 14"
echo "=========================================="
echo "This will take 3-5 minutes..."
echo ""
./setup_t001.sh
echo ""
echo "✓ T001 Complete"
echo ""

# Verify package.json was created
if [ ! -f "package.json" ]; then
    echo "❌ ERROR: package.json was not created"
    exit 1
fi
echo "✓ Verified: package.json exists"
echo ""

# Step 3: Execute T002 - Install Core Dependencies
echo "=========================================="
echo "Step 3: Execute T002 - Install Core Dependencies"
echo "=========================================="
echo "This will take 2-3 minutes..."
echo ""
./setup_t002.sh
echo ""
echo "✓ T002 Complete"
echo ""

# Verify Prisma was initialized
if [ ! -d "prisma" ]; then
    echo "❌ ERROR: prisma directory was not created"
    exit 1
fi
echo "✓ Verified: prisma directory exists"
echo ""

# Step 4: Execute T009-T010 - Install Test Frameworks
echo "=========================================="
echo "Step 4: Execute T009-T010 - Install Test Frameworks"
echo "=========================================="
echo "This will take 5-10 minutes..."
echo ""
./setup_t009_t010.sh
echo ""
echo "✓ T009-T010 Complete"
echo ""

# Step 5: Summary
echo "=========================================="
echo "Phase 1 Setup Complete!"
echo "=========================================="
echo ""
echo "Created directories:"
ls -ld app/ prisma/ tests/ 2>/dev/null || echo "Some directories may not exist yet"
echo ""
echo "Key files created:"
ls -la package.json tsconfig.json .env .env.example 2>/dev/null || echo "Some files may not exist yet"
echo ""
echo "Dependencies installed:"
echo ""
echo "Core frameworks:"
grep -E '"next"|"react"|"typescript"' package.json 2>/dev/null || echo "Next.js packages check failed"
echo ""
echo "Database (Prisma):"
grep -E '"prisma"|"@prisma/client"' package.json 2>/dev/null || echo "Prisma packages check failed"
echo ""
echo "Testing frameworks:"
grep -E '"vitest"|"playwright"' package.json 2>/dev/null || echo "Test packages check failed"
echo ""
echo "=========================================="
echo "Next Steps:"
echo "=========================================="
echo "1. Add test scripts to package.json (manual step required)"
echo "2. Run: npm run build"
echo "3. Run: npm test"
echo "4. Continue with T006-T008 to complete Phase 1"
echo ""
