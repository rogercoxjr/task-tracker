#!/bin/bash
set -e

cd /Users/rogercox/task-tracker

echo "=========================================="
echo "Manual Setup for Next.js 14 + Dependencies"
echo "=========================================="
echo ""

# Step 1: Create package.json
echo "Creating package.json..."
cat > package.json << 'EOF'
{
  "name": "task-tracker",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "^15.1.3",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@types/node": "^22",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "typescript": "^5",
    "eslint": "^9",
    "eslint-config-next": "^15.1.3",
    "tailwindcss": "^3.4.1",
    "postcss": "^8",
    "autoprefixer": "^10.0.1"
  }
}
EOF

echo "✅ package.json created"
echo ""

# Step 2: Install dependencies
echo "Installing dependencies (this may take 3-5 minutes)..."
npm install

echo ""
echo "✅ Dependencies installed"
echo ""

# Step 3: Create app directory structure
echo "Creating app/ directory structure..."

mkdir -p app

# Create app/layout.tsx
cat > app/layout.tsx << 'EOF'
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Cox House Cup',
  description: 'Gamified family chore tracking system',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
EOF

# Create app/page.tsx
cat > app/page.tsx << 'EOF'
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Cox House Cup</h1>
        <p className="text-xl text-gray-600">
          Gamified Family Chore Tracking System
        </p>
        <p className="mt-4 text-sm text-gray-500">
          Phase 1 Setup Complete ✓
        </p>
      </div>
    </main>
  )
}
EOF

# Create app/globals.css
cat > app/globals.css << 'EOF'
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --foreground-rgb: 0, 0, 0;
  --background-start-rgb: 214, 219, 220;
  --background-end-rgb: 255, 255, 255;
}

body {
  color: rgb(var(--foreground-rgb));
  background: linear-gradient(
      to bottom,
      transparent,
      rgb(var(--background-end-rgb))
    )
    rgb(var(--background-start-rgb));
}
EOF

echo "✅ App directory created with layout.tsx, page.tsx, globals.css"
echo ""

# Step 4: Install Prisma
echo "Installing Prisma..."
npm install prisma @prisma/client --save-dev

echo "✅ Prisma installed"
echo ""

# Step 5: Initialize Prisma
echo "Initializing Prisma with PostgreSQL..."
npx prisma init --datasource-provider postgresql

echo "✅ Prisma initialized"
echo ""

# Step 6: Update .env
echo "Updating .env with development database URL..."
cat > .env << 'EOF'
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/cox_house_cup?schema=public"
NEXTAUTH_SECRET="dev-secret-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
EOF

echo "✅ .env updated"
echo ""

# Step 7: Install tsx
echo "Installing tsx for seed scripts..."
npm install --save-dev tsx

echo "✅ tsx installed"
echo ""

# Step 8: Install test frameworks
echo "Installing Vitest and testing utilities..."
npm install --save-dev \
  vitest \
  @vitest/ui \
  @vitest/coverage-v8 \
  @vitejs/plugin-react \
  jsdom \
  @testing-library/react \
  @testing-library/jest-dom \
  @testing-library/user-event

echo "✅ Vitest installed"
echo ""

echo "Installing Playwright..."
npm install --save-dev @playwright/test

echo "✅ Playwright installed"
echo ""

echo "Installing Playwright browsers..."
npx playwright install chromium firefox webkit

echo "✅ Playwright browsers installed"
echo ""

# Step 9: Add scripts to package.json
echo "Adding additional scripts to package.json..."
npm pkg set scripts.test="vitest"
npm pkg set scripts.test:ui="vitest --ui"
npm pkg set scripts.test:coverage="vitest --coverage"
npm pkg set scripts.test:watch="vitest --watch"
npm pkg set scripts.test:e2e="playwright test"
npm pkg set scripts.test:e2e:ui="playwright test --ui"
npm pkg set scripts.test:e2e:headed="playwright test --headed"
npm pkg set scripts.db:migrate="prisma migrate dev"
npm pkg set scripts.db:generate="prisma generate"
npm pkg set scripts.db:push="prisma db push"
npm pkg set scripts.db:studio="prisma studio"
npm pkg set scripts.db:seed="tsx prisma/seed.ts"

echo "✅ Scripts added to package.json"
echo ""

echo "=========================================="
echo "✅ COMPLETE SETUP FINISHED!"
echo "=========================================="
echo ""
echo "Created:"
echo "  ✓ package.json with all dependencies"
echo "  ✓ app/layout.tsx"
echo "  ✓ app/page.tsx"
echo "  ✓ app/globals.css"
echo "  ✓ prisma/schema.prisma"
echo "  ✓ .env with database URL"
echo "  ✓ node_modules/ with all packages"
echo ""
echo "Installed packages:"
echo "  ✓ Next.js 15, React 19, TypeScript"
echo "  ✓ Tailwind CSS, PostCSS, Autoprefixer"
echo "  ✓ ESLint with Next.js config"
echo "  ✓ Prisma ORM + Client"
echo "  ✓ Vitest + Testing Library"
echo "  ✓ Playwright + Browsers"
echo ""
echo "Next steps:"
echo "  1. Run: npm run build"
echo "  2. Run: npm test"
echo "  3. Run: npm run dev (to start development server)"
echo ""
echo "Phase 1 (T001-T010) is now complete!"
echo "=========================================="
