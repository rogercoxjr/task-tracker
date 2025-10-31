#!/bin/bash

# Automated Phase 1 Setup with Progress Reporting
# This script runs all setup tasks and generates a detailed report

PROJECT_ROOT="/Users/rogercox/task-tracker"
LOG_FILE="$PROJECT_ROOT/setup_execution_log.txt"
REPORT_FILE="$PROJECT_ROOT/SETUP_EXECUTION_REPORT.md"

cd "$PROJECT_ROOT"

# Clear previous log
> "$LOG_FILE"
> "$REPORT_FILE"

# Function to log with timestamp
log() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

# Function to log to report
report() {
    echo "$1" >> "$REPORT_FILE"
}

# Initialize report
report "# Phase 1 Setup Execution Report"
report ""
report "**Date**: $(date '+%Y-%m-%d %H:%M:%S')"
report "**Project Root**: $PROJECT_ROOT"
report ""
report "---"
report ""

log "=========================================="
log "Phase 1 Setup - Cox House Cup Project"
log "=========================================="
log ""

# Step 0: Pre-flight checks
log "Pre-flight Checks..."
report "## Pre-flight Checks"
report ""

log "Checking Node.js version..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    log "✓ Node.js: $NODE_VERSION"
    report "- ✅ Node.js installed: \`$NODE_VERSION\`"
else
    log "✗ Node.js not found!"
    report "- ❌ Node.js not found - INSTALLATION CANNOT PROCEED"
    exit 1
fi

log "Checking npm version..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    log "✓ npm: $NPM_VERSION"
    report "- ✅ npm installed: \`$NPM_VERSION\`"
else
    log "✗ npm not found!"
    report "- ❌ npm not found - INSTALLATION CANNOT PROCEED"
    exit 1
fi

log "Checking disk space..."
DISK_SPACE=$(df -h . | tail -1 | awk '{print $4}')
log "✓ Available disk space: $DISK_SPACE"
report "- ✅ Available disk space: \`$DISK_SPACE\`"

report ""
report "---"
report ""

# Step 1: Make scripts executable
log ""
log "=========================================="
log "Step 1: Making Scripts Executable"
log "=========================================="
report "## Step 1: Making Scripts Executable"
report ""

chmod +x setup_t001.sh setup_t002.sh setup_t009_t010.sh 2>&1 | tee -a "$LOG_FILE"

if [ $? -eq 0 ]; then
    log "✓ Scripts are now executable"
    report "**Status**: ✅ SUCCESS"
    report ""
    report "Scripts made executable:"
    report "- setup_t001.sh"
    report "- setup_t002.sh"
    report "- setup_t009_t010.sh"
else
    log "✗ Failed to make scripts executable"
    report "**Status**: ❌ FAILED"
    exit 1
fi

report ""
report "---"
report ""

# Step 2: Execute T001 - Initialize Next.js
log ""
log "=========================================="
log "Step 2: Execute T001 - Initialize Next.js"
log "=========================================="
log "Started: $(date '+%H:%M:%S')"
report "## Step 2: T001 - Initialize Next.js 14"
report ""
report "**Started**: $(date '+%H:%M:%S')"
report ""

START_TIME=$(date +%s)

./setup_t001.sh 2>&1 | tee -a "$LOG_FILE"
T001_EXIT_CODE=$?

END_TIME=$(date +%s)
DURATION=$((END_TIME - START_TIME))

log "Completed: $(date '+%H:%M:%S') (Duration: ${DURATION}s)"

if [ $T001_EXIT_CODE -eq 0 ]; then
    log "✓ T001 Completed Successfully"
    report "**Status**: ✅ SUCCESS"
    report "**Duration**: ${DURATION} seconds"
    report ""

    # Verify package.json was created
    if [ -f "package.json" ]; then
        log "✓ Verified: package.json exists"
        report "**Verification**: ✅ package.json created"
        report ""
        report "**Installed Core Packages**:"
        report '```json'
        grep -E '"(next|react|typescript)"' package.json | tee -a "$REPORT_FILE"
        report '```'
    else
        log "✗ WARNING: package.json not found"
        report "**Verification**: ⚠️ package.json not found"
    fi

    # Check app directory
    if [ -d "app" ]; then
        log "✓ Verified: app/ directory exists"
        report ""
        report "**App Directory Created**: ✅"
        report '```'
        ls -la app/ | tee -a "$REPORT_FILE"
        report '```'
    fi
else
    log "✗ T001 FAILED with exit code $T001_EXIT_CODE"
    report "**Status**: ❌ FAILED (Exit code: $T001_EXIT_CODE)"
    report ""
    report "See log file for details: \`setup_execution_log.txt\`"
    exit 1
fi

report ""
report "---"
report ""

# Step 3: Execute T002 - Install Core Dependencies
log ""
log "=========================================="
log "Step 3: Execute T002 - Install Core Dependencies"
log "=========================================="
log "Started: $(date '+%H:%M:%S')"
report "## Step 3: T002 - Install Core Dependencies"
report ""
report "**Started**: $(date '+%H:%M:%S')"
report ""

START_TIME=$(date +%s)

./setup_t002.sh 2>&1 | tee -a "$LOG_FILE"
T002_EXIT_CODE=$?

END_TIME=$(date +%s)
DURATION=$((END_TIME - START_TIME))

log "Completed: $(date '+%H:%M:%S') (Duration: ${DURATION}s)"

if [ $T002_EXIT_CODE -eq 0 ]; then
    log "✓ T002 Completed Successfully"
    report "**Status**: ✅ SUCCESS"
    report "**Duration**: ${DURATION} seconds"
    report ""

    # Verify Prisma
    if [ -d "prisma" ]; then
        log "✓ Verified: prisma/ directory exists"
        report "**Prisma Initialized**: ✅"
        report ""
        report '```'
        ls -la prisma/ | tee -a "$REPORT_FILE"
        report '```'
    fi

    # Verify .env files
    if [ -f ".env" ] && [ -f ".env.example" ]; then
        log "✓ Verified: .env and .env.example exist"
        report ""
        report "**Environment Files Created**: ✅"
    fi

    report ""
    report "**Installed Prisma Packages**:"
    report '```json'
    grep -E '"(prisma|@prisma/client)"' package.json | tee -a "$REPORT_FILE"
    report '```'
else
    log "✗ T002 FAILED with exit code $T002_EXIT_CODE"
    report "**Status**: ❌ FAILED (Exit code: $T002_EXIT_CODE)"
    exit 1
fi

report ""
report "---"
report ""

# Step 4: Execute T009-T010 - Install Test Frameworks
log ""
log "=========================================="
log "Step 4: Execute T009-T010 - Install Test Frameworks"
log "=========================================="
log "Started: $(date '+%H:%M:%S')"
log "NOTE: This step may take 5-10 minutes (downloading browsers)"
report "## Step 4: T009-T010 - Install Test Frameworks"
report ""
report "**Started**: $(date '+%H:%M:%S')"
report ""
report "*Note: This step downloads browser binaries (~500MB)*"
report ""

START_TIME=$(date +%s)

./setup_t009_t010.sh 2>&1 | tee -a "$LOG_FILE"
T009_EXIT_CODE=$?

END_TIME=$(date +%s)
DURATION=$((END_TIME - START_TIME))

log "Completed: $(date '+%H:%M:%S') (Duration: ${DURATION}s)"

if [ $T009_EXIT_CODE -eq 0 ]; then
    log "✓ T009-T010 Completed Successfully"
    report "**Status**: ✅ SUCCESS"
    report "**Duration**: ${DURATION} seconds"
    report ""

    # Verify test configs
    if [ -f "vitest.config.ts" ] && [ -f "playwright.config.ts" ]; then
        log "✓ Verified: test configuration files exist"
        report "**Test Configurations Created**: ✅"
        report "- vitest.config.ts"
        report "- playwright.config.ts"
    fi

    # Verify test directory
    if [ -d "tests" ]; then
        log "✓ Verified: tests/ directory exists"
        report ""
        report "**Test Directory Structure**:"
        report '```'
        tree tests/ 2>/dev/null || ls -laR tests/ | head -30 | tee -a "$REPORT_FILE"
        report '```'
    fi

    report ""
    report "**Installed Test Packages**:"
    report '```json'
    grep -E '"(vitest|playwright|@testing-library)"' package.json | tee -a "$REPORT_FILE"
    report '```'
else
    log "✗ T009-T010 FAILED with exit code $T009_EXIT_CODE"
    report "**Status**: ❌ FAILED (Exit code: $T009_EXIT_CODE)"
    exit 1
fi

report ""
report "---"
report ""

# Step 5: Final Verification
log ""
log "=========================================="
log "Step 5: Final Verification"
log "=========================================="
report "## Step 5: Final Verification"
report ""

log "Checking project structure..."
report "### Project Structure"
report ""
report '```'
ls -la | grep -E '^d|package.json|tsconfig.json|\.env' | tee -a "$REPORT_FILE"
report '```'

log ""
log "All dependencies installed:"
report ""
report "### All Installed Dependencies"
report ""
report '```json'
cat package.json | grep -A 100 '"dependencies"' | head -50 | tee -a "$REPORT_FILE"
report '```'

report ""
report "---"
report ""

# Success Summary
log ""
log "=========================================="
log "PHASE 1 SETUP COMPLETE!"
log "=========================================="
log ""
log "✅ T001: Next.js initialized"
log "✅ T002: Core dependencies installed"
log "✅ T009-T010: Test frameworks installed"
log ""
log "Next steps:"
log "1. Add test scripts to package.json"
log "2. Run: npm run build"
log "3. Run: npm test"
log "4. Continue with Phase 2"
log ""
log "Full report saved to: $REPORT_FILE"
log "Detailed log saved to: $LOG_FILE"

report "## Summary"
report ""
report "✅ **All Phase 1 Setup Tasks Completed Successfully**"
report ""
report "### Completed Tasks:"
report "- ✅ T001: Next.js 14 project initialized"
report "- ✅ T002: Core dependencies installed (Prisma, NextAuth, etc.)"
report "- ✅ T009: Vitest testing framework configured and installed"
report "- ✅ T010: Playwright E2E testing configured and installed"
report ""
report "### What Was Created:"
report "- package.json with all dependencies"
report "- app/ directory with Next.js App Router"
report "- prisma/ directory with schema"
report "- tests/ directory with example tests"
report "- Configuration files (tsconfig.json, vitest.config.ts, playwright.config.ts)"
report "- Environment templates (.env, .env.example)"
report ""
report "### Next Steps:"
report "1. **Add test scripts to package.json** (see EXECUTE_NOW.md for details)"
report "2. **Validate build**: \`npm run build\`"
report "3. **Run tests**: \`npm test\`"
report "4. **Continue to Phase 2**: Foundational Infrastructure"
report ""
report "---"
report ""
report "**Setup Log**: See \`setup_execution_log.txt\` for detailed output"
report "**Generated**: $(date '+%Y-%m-%d %H:%M:%S')"

echo ""
echo "=========================================="
echo "Report generated: $REPORT_FILE"
echo "Log file: $LOG_FILE"
echo "=========================================="
