#!/bin/bash
set -e

cd /Users/rogercox/task-tracker

echo "Installing Prisma packages..."
npm install prisma@latest @prisma/client@latest --save-dev

echo "Initializing Prisma with PostgreSQL..."
npx prisma init --datasource-provider postgresql

echo "Updating .env with development database URL..."
cat > .env << 'EOF'
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/cox_house_cup?schema=public"
NEXTAUTH_SECRET="dev-secret-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
EOF

echo "Creating .env.example template..."
cat > .env.example << 'EOF'
DATABASE_URL="postgresql://user:password@localhost:5432/cox_house_cup?schema=public"
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"
EOF

echo "Installing tsx for seed scripts..."
npm install --save-dev tsx

echo "Adding database scripts to package.json..."
# This will be done manually after we verify package.json exists

echo "Prisma configuration complete!"
echo ""
echo "Installed Prisma packages:"
grep -E '"prisma"|"@prisma/client"' package.json
