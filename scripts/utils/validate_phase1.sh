#!/bin/bash

# Validation Script for Phase 1 Tasks (T001-T010)
# Checks which tasks are complete vs pending installation

set -e

echo "=========================================="
echo "Phase 1 Validation Report"
echo "=========================================="
echo ""

# Color codes
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Counters
total_tasks=10
config_complete=0
install_complete=0

echo "Configuration Files Status:"
echo ""

# T001: Next.js initialization
echo -n "T001 - Next.js Project: "
if [ -f "package.json" ] && [ -d "app" ]; then
    echo -e "${GREEN}✓ COMPLETE${NC}"
    ((install_complete++))
    ((config_complete++))
elif [ -f "tsconfig.json" ] && [ -f "next.config.js" ]; then
    echo -e "${YELLOW}⚠ CONFIG READY, INSTALL PENDING${NC}"
    ((config_complete++))
else
    echo -e "${RED}✗ MISSING${NC}"
fi

# T002: Dependencies
echo -n "T002 - Dependencies: "
if [ -f "package.json" ] && [ -d "node_modules" ]; then
    echo -e "${GREEN}✓ INSTALLED${NC}"
    ((install_complete++))
    ((config_complete++))
elif [ -f "package.json" ]; then
    echo -e "${YELLOW}⚠ package.json EXISTS, node_modules MISSING${NC}"
    ((config_complete++))
else
    echo -e "${RED}✗ PENDING${NC}"
fi

# T003: ESLint
echo -n "T003 - ESLint: "
if [ -f ".eslintrc.json" ]; then
    echo -e "${GREEN}✓ COMPLETE${NC}"
    ((config_complete++))
    if [ -d "node_modules/eslint" ]; then
        ((install_complete++))
    fi
else
    echo -e "${RED}✗ MISSING${NC}"
fi

# T004: Prettier
echo -n "T004 - Prettier: "
if [ -f ".prettierrc" ]; then
    echo -e "${GREEN}✓ COMPLETE${NC}"
    ((config_complete++))
    if [ -d "node_modules/prettier" ]; then
        ((install_complete++))
    fi
else
    echo -e "${RED}✗ MISSING${NC}"
fi

# T005: Tailwind CSS
echo -n "T005 - Tailwind CSS: "
if [ -f "tailwind.config.ts" ]; then
    echo -e "${GREEN}✓ COMPLETE${NC}"
    ((config_complete++))
    if [ -d "node_modules/tailwindcss" ]; then
        ((install_complete++))
    fi
else
    echo -e "${RED}✗ MISSING${NC}"
fi

# T006: TypeScript Strict Mode
echo -n "T006 - TypeScript Strict: "
if [ -f "tsconfig.json" ] && grep -q '"strict": true' tsconfig.json; then
    echo -e "${GREEN}✓ COMPLETE${NC}"
    ((config_complete++))
    if [ -d "node_modules/typescript" ]; then
        ((install_complete++))
    fi
else
    echo -e "${RED}✗ MISSING${NC}"
fi

# T007: Environment Variables
echo -n "T007 - .env.example: "
if [ -f ".env.example" ]; then
    echo -e "${GREEN}✓ COMPLETE${NC}"
    ((config_complete++))
    ((install_complete++))
else
    echo -e "${RED}✗ MISSING${NC}"
fi

# T008: Next.js Config
echo -n "T008 - Next.js Config: "
if [ -f "next.config.js" ]; then
    echo -e "${GREEN}✓ COMPLETE${NC}"
    ((config_complete++))
    if [ -f "package.json" ]; then
        ((install_complete++))
    fi
else
    echo -e "${RED}✗ MISSING${NC}"
fi

# T009: Vitest
echo -n "T009 - Vitest: "
if [ -f "vitest.config.ts" ] && [ -f "tests/setup.ts" ]; then
    echo -e "${GREEN}✓ COMPLETE${NC}"
    ((config_complete++))
    if [ -d "node_modules/vitest" ]; then
        ((install_complete++))
    fi
else
    echo -e "${RED}✗ MISSING${NC}"
fi

# T010: Playwright
echo -n "T010 - Playwright: "
if [ -f "playwright.config.ts" ] && [ -d "tests/e2e" ]; then
    echo -e "${GREEN}✓ COMPLETE${NC}"
    ((config_complete++))
    if [ -d "node_modules/@playwright/test" ]; then
        ((install_complete++))
    fi
else
    echo -e "${RED}✗ MISSING${NC}"
fi

echo ""
echo "=========================================="
echo "Summary:"
echo "=========================================="
echo ""

config_percent=$((config_complete * 100 / total_tasks))
install_percent=$((install_complete * 100 / total_tasks))

echo "Configuration: $config_complete/$total_tasks tasks ($config_percent%)"
echo "Installation: $install_complete/$total_tasks tasks ($install_percent%)"
echo ""

if [ $install_complete -eq $total_tasks ]; then
    echo -e "${GREEN}✅ Phase 1 COMPLETE!${NC}"
    echo ""
    echo "Next steps:"
    echo "  • Run 'npm run build' to verify"
    echo "  • Run 'npm test' to verify tests"
    echo "  • Begin Phase 2: Foundational Infrastructure"
elif [ $config_complete -eq $total_tasks ]; then
    echo -e "${YELLOW}⚠️  Configuration complete, installation pending${NC}"
    echo ""
    echo "Run these commands to complete Phase 1:"
    echo ""
    echo "  chmod +x setup_t001.sh setup_t002.sh setup_t009_t010.sh"
    echo "  ./setup_t001.sh"
    echo "  ./setup_t002.sh"
    echo "  ./setup_t009_t010.sh"
    echo ""
    echo "Estimated time: 10-15 minutes"
else
    echo -e "${RED}✗ Phase 1 INCOMPLETE${NC}"
    echo ""
    echo "Missing configuration files. Review tasks T001-T010."
fi

echo ""
echo "Detailed report: VALIDATION_REPORT_T001_T010.md"
echo "=========================================="
