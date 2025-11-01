#!/bin/bash
set -e

echo "🧪 Cox House Cup - Test Runner"
echo "================================"

# Set test environment
export NODE_ENV=test
export DATABASE_URL="postgresql://postgres:postgres@localhost:5432/cox_house_cup_test"

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo ""
echo -e "${YELLOW}Step 1: Setting up test database...${NC}"

# Create test database if it doesn't exist
psql -U postgres -h localhost -tc "SELECT 1 FROM pg_database WHERE datname = 'cox_house_cup_test'" | grep -q 1 || \
  psql -U postgres -h localhost -c "CREATE DATABASE cox_house_cup_test"

echo -e "${GREEN}✓ Test database ready${NC}"

echo ""
echo -e "${YELLOW}Step 2: Running database migrations...${NC}"

# Apply Prisma schema to test database
npx prisma migrate deploy

echo -e "${GREEN}✓ Migrations applied${NC}"

echo ""
echo -e "${YELLOW}Step 3: Generating Prisma client...${NC}"

npx prisma generate

echo -e "${GREEN}✓ Prisma client generated${NC}"

echo ""
echo -e "${YELLOW}Step 4: Running integration tests...${NC}"

# Run integration tests only
npm test -- tests/integration/

echo ""
echo -e "${GREEN}✓ Tests completed!${NC}"

# Optional: Run specific test files
echo ""
echo "To run specific tests:"
echo "  npm test -- tests/integration/tasks-api.test.ts"
echo "  npm test -- tests/integration/task-workflow.test.ts"
echo "  npm test -- tests/integration/auth-api.test.ts"
