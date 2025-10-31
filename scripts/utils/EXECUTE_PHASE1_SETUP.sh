#!/bin/bash
# PHASE 1 SETUP EXECUTION SCRIPT
# This script executes all three Phase 1 setup scripts and provides detailed reporting

set -e  # Exit on error

cd /Users/rogercox/task-tracker

echo "=========================================="
echo "PHASE 1 SETUP - Cox House Cup Project"
echo "=========================================="
echo "Starting at: $(date)"
echo ""

# Make scripts executable
echo "Making scripts executable..."
chmod +x setup_t001.sh setup_t002.sh setup_t009_t010.sh
echo "✅ Scripts are now executable"
echo ""

# Execute T001: Initialize Next.js 14
echo "=========================================="
echo "Starting T001: Initialize Next.js 14"
echo "=========================================="
echo "This will create the Next.js application structure..."
echo ""

./setup_t001.sh
T001_EXIT=$?

echo ""
echo "T001 Exit Code: $T001_EXIT"
if [ $T001_EXIT -eq 0 ]; then
    echo "✅ T001 completed successfully"
else
    echo "❌ T001 failed with exit code $T001_EXIT"
fi
echo ""

# Execute T002: Install Prisma
echo "=========================================="
echo "Starting T002: Install Prisma"
echo "=========================================="
echo "This will install Prisma ORM and configure database..."
echo ""

./setup_t002.sh
T002_EXIT=$?

echo ""
echo "T002 Exit Code: $T002_EXIT"
if [ $T002_EXIT -eq 0 ]; then
    echo "✅ T002 completed successfully"
else
    echo "❌ T002 failed with exit code $T002_EXIT"
fi
echo ""

# Execute T009-T010: Install Test Frameworks
echo "=========================================="
echo "Starting T009-T010: Install Test Frameworks"
echo "=========================================="
echo "This will install Vitest and Playwright testing frameworks..."
echo ""

./setup_t009_t010.sh
T009_EXIT=$?

echo ""
echo "T009-T010 Exit Code: $T009_EXIT"
if [ $T009_EXIT -eq 0 ]; then
    echo "✅ T009-T010 completed successfully"
else
    echo "❌ T009-T010 failed with exit code $T009_EXIT"
fi
echo ""

# VERIFICATION SECTION
echo "=========================================="
echo "VERIFICATION - Checking Installation"
echo "=========================================="
echo ""

# Check if package.json was created
echo "1. Checking package.json..."
if [ -f "package.json" ]; then
    echo "✅ package.json created"
    echo ""
    echo "Main dependencies:"
    cat package.json | grep -A 30 '"dependencies"' | head -35
    echo ""
    echo "DevDependencies:"
    cat package.json | grep -A 30 '"devDependencies"' | head -35
else
    echo "❌ package.json NOT found"
fi

echo ""
echo "=========================================="

# Check if app directory was created
echo "2. Checking app/ directory..."
if [ -d "app" ]; then
    echo "✅ app/ directory created"
    echo ""
    echo "Contents:"
    ls -la app/
    echo ""
    echo "File tree:"
    find app -type f | head -20
else
    echo "❌ app/ directory NOT found"
fi

echo ""
echo "=========================================="

# Check if prisma directory was created
echo "3. Checking prisma/ directory..."
if [ -d "prisma" ]; then
    echo "✅ prisma/ directory created"
    echo ""
    echo "Contents:"
    ls -la prisma/
    echo ""
    if [ -f "prisma/schema.prisma" ]; then
        echo "Prisma schema (first 20 lines):"
        head -20 prisma/schema.prisma
    fi
else
    echo "❌ prisma/ directory NOT found"
fi

echo ""
echo "=========================================="

# Check if tests directory was created
echo "4. Checking tests/ directory..."
if [ -d "tests" ]; then
    echo "✅ tests/ directory created"
    echo ""
    echo "Contents:"
    find tests -type f
else
    echo "❌ tests/ directory NOT found"
fi

echo ""
echo "=========================================="

# Check if node_modules exists
echo "5. Checking node_modules..."
if [ -d "node_modules" ]; then
    echo "✅ node_modules/ installed"
    echo "Size: $(du -sh node_modules/ | cut -f1)"
    echo ""
    echo "Key packages installed:"
    ls -d node_modules/next node_modules/react node_modules/prisma node_modules/@playwright 2>/dev/null || echo "Checking packages..."
else
    echo "❌ node_modules/ NOT found"
fi

echo ""
echo "=========================================="

# Check configuration files
echo "6. Checking configuration files..."
for file in "next.config.js" "next.config.mjs" "tsconfig.json" "tailwind.config.ts" ".env" ".env.example" "vitest.config.ts" "playwright.config.ts"; do
    if [ -f "$file" ]; then
        echo "✅ $file exists"
    else
        echo "⚠️  $file not found"
    fi
done

echo ""
echo "=========================================="
echo "FINAL SUMMARY"
echo "=========================================="
echo ""
echo "Script Exit Codes:"
echo "  T001 (Next.js):      $T001_EXIT"
echo "  T002 (Prisma):       $T002_EXIT"
echo "  T009-T010 (Testing): $T009_EXIT"
echo ""

if [ $T001_EXIT -eq 0 ] && [ $T002_EXIT -eq 0 ] && [ $T009_EXIT -eq 0 ]; then
    echo "=========================================="
    echo "✅ ALL SCRIPTS COMPLETED SUCCESSFULLY"
    echo "=========================================="
    echo ""
    echo "Phase 1 setup is complete!"
    echo ""
    echo "Next steps:"
    echo "  1. Review the created files and directories"
    echo "  2. Start the development server: npm run dev"
    echo "  3. Run tests: npm test"
    echo "  4. Set up PostgreSQL database"
    echo "  5. Run Prisma migrations: npx prisma migrate dev"
    echo ""
else
    echo "=========================================="
    echo "⚠️  SOME SCRIPTS FAILED"
    echo "=========================================="
    echo ""
    echo "Please review the error messages above."
    echo ""
fi

echo "Completed at: $(date)"
echo ""
