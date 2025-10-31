# Quick Execution Guide for T001-T002

**Status**: Ready to execute
**Required Actions**: Run the commands below in order

## Execute All Setup Steps

```bash
# Navigate to project root
cd /Users/rogercox/task-tracker

# Make scripts executable
chmod +x setup_t001.sh setup_t002.sh

# Execute T001: Initialize Next.js 14
echo "=== Executing T001: Initialize Next.js 14 ==="
./setup_t001.sh

# Execute T002: Configure Prisma
echo "=== Executing T002: Configure Prisma ==="
./setup_t002.sh

# Manually add database scripts to package.json
echo "=== Manual Step Required ==="
echo "Edit package.json and add these scripts to the 'scripts' section:"
echo '  "db:migrate": "prisma migrate dev",'
echo '  "db:generate": "prisma generate",'
echo '  "db:push": "prisma db push",'
echo '  "db:studio": "prisma studio",'
echo '  "db:seed": "tsx prisma/seed.ts"'

# Verify installation
echo "=== Verifying Installation ==="
echo "Next.js version:"
grep '"next":' package.json

echo "React version:"
grep '"react":' package.json

echo "TypeScript version:"
grep '"typescript":' package.json

echo "Prisma packages:"
grep -E '"prisma"|"@prisma/client"' package.json

echo "File structure:"
ls -la app/ prisma/

echo "=== Setup Complete ==="
echo "See SETUP_T001_T002.md for detailed documentation"
echo "Next: Update tasks.md to mark T001-T002 as complete"
```

## Alternative: All-in-One Manual Execution

If the scripts don't work, run these commands directly:

```bash
cd /Users/rogercox/task-tracker

# T001: Initialize Next.js
npx create-next-app@latest . --typescript --tailwind --app --no-src --import-alias "@/*" --use-npm --yes

# T002: Install and configure Prisma
npm install prisma@latest @prisma/client@latest --save-dev
npx prisma init --datasource-provider postgresql
npm install --save-dev tsx

# Create .env
cat > .env << 'EOF'
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/cox_house_cup?schema=public"
NEXTAUTH_SECRET="dev-secret-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
EOF

# Create .env.example
cat > .env.example << 'EOF'
DATABASE_URL="postgresql://user:password@localhost:5432/cox_house_cup?schema=public"
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"
EOF

echo "Setup complete! Now manually add database scripts to package.json"
```

## After Execution

1. Manually edit `package.json` to add database scripts (see SETUP_T001_T002.md)
2. Mark T001-T002 as complete in `specs/001-cox-house-cup/tasks.md`
3. Proceed to T003-T010 (remaining Phase 1 tasks)

## Files Ready for You

- ✅ `.gitignore` - Already created with proper patterns
- ✅ `setup_t001.sh` - Automated script for Next.js initialization
- ✅ `setup_t002.sh` - Automated script for Prisma configuration
- ✅ `SETUP_T001_T002.md` - Comprehensive documentation and troubleshooting
- ✅ `EXECUTE_SETUP.md` - This quick execution guide

**Next Command**: Run the bash commands above, or execute the individual setup scripts.
