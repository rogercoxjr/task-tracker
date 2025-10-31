#!/bin/bash
set -e

cd /Users/rogercox/task-tracker

echo "Initializing Next.js 14 project with TypeScript..."
npx create-next-app@latest . --typescript --tailwind --app --no-src --import-alias "@/*" --use-npm --yes

echo "Next.js initialization complete!"
echo ""
echo "Installed packages:"
grep -E '"next"|"react"|"typescript"' package.json
