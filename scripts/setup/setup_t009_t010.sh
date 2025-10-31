#!/bin/bash

# Setup script for T009-T010: Configure Vitest and Playwright testing frameworks
# This script installs test dependencies and verifies the configuration

set -e  # Exit on error

echo "=========================================="
echo "T009-T010: Testing Framework Setup"
echo "=========================================="
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found"
    echo "Please run this script from the project root"
    echo "Make sure T001-T002 have been completed (Next.js initialized)"
    exit 1
fi

echo "✓ Found package.json"
echo ""

# T009: Install Vitest and testing utilities
echo "📦 Installing Vitest and testing utilities..."
npm install --save-dev \
    vitest \
    @vitest/ui \
    @vitest/coverage-v8 \
    @vitejs/plugin-react \
    jsdom \
    @testing-library/react \
    @testing-library/jest-dom \
    @testing-library/user-event

echo "✓ Vitest dependencies installed"
echo ""

# T010: Install Playwright
echo "📦 Installing Playwright..."
npm install --save-dev @playwright/test

echo "✓ Playwright installed"
echo ""

# Install Playwright browsers
echo "🌐 Installing Playwright browsers..."
npx playwright install chromium firefox webkit

echo "✓ Playwright browsers installed"
echo ""

# Verify vitest.config.ts exists
if [ -f "vitest.config.ts" ]; then
    echo "✓ vitest.config.ts exists"
else
    echo "⚠️  Warning: vitest.config.ts not found (should have been created)"
fi

# Verify playwright.config.ts exists
if [ -f "playwright.config.ts" ]; then
    echo "✓ playwright.config.ts exists"
else
    echo "⚠️  Warning: playwright.config.ts not found (should have been created)"
fi

# Verify test directories exist
if [ -d "tests" ]; then
    echo "✓ tests/ directory exists"
else
    echo "⚠️  Warning: tests/ directory not found"
fi

echo ""
echo "=========================================="
echo "✅ T009-T010 Setup Complete!"
echo "=========================================="
echo ""
echo "Test configurations created:"
echo "  • vitest.config.ts - Unit/integration test config"
echo "  • playwright.config.ts - E2E test config"
echo "  • tests/setup.ts - Vitest global setup"
echo "  • tests/unit/ - Unit test examples"
echo "  • tests/integration/ - Integration test examples"
echo "  • tests/e2e/ - E2E test examples"
echo ""
echo "Next steps:"
echo "  1. Add test scripts to package.json:"
echo "     \"test\": \"vitest\""
echo "     \"test:ui\": \"vitest --ui\""
echo "     \"test:coverage\": \"vitest --coverage\""
echo "     \"test:e2e\": \"playwright test\""
echo "     \"test:e2e:ui\": \"playwright test --ui\""
echo ""
echo "  2. Run tests:"
echo "     npm test                  # Run unit tests"
echo "     npm run test:coverage     # With coverage"
echo "     npm run test:e2e          # Run E2E tests"
echo ""
echo "  3. Continue with T006-T008 to complete Phase 1"
echo ""
