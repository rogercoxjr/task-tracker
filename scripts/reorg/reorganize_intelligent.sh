#!/bin/bash
# Intelligent Project Reorganization Script
# Organizes task-tracker according to Next.js 14 + TypeScript best practices

set -e  # Exit on error

echo "🚀 Starting intelligent project reorganization..."

# 1. Create src/ directory structure
echo "📁 Creating src/ directory structure..."
mkdir -p src/components/ui
mkdir -p src/components/layout
mkdir -p src/components/auth
mkdir -p src/components/tasks
mkdir -p src/components/sprints
mkdir -p src/components/points
mkdir -p src/components/audit
mkdir -p src/lib
mkdir -p src/services
mkdir -p src/types
mkdir -p src/templates/email

echo "✅ src/ directories created"

# 2. Create placeholder README files for src/ subdirectories
echo "📝 Creating README files in src/ subdirectories..."

cat > src/components/README.md << 'EOF'
# Components

React components organized by feature area:

- **ui/** - Reusable UI components (Button, Input, Modal, etc.)
- **layout/** - Layout components (Navigation, Header, Footer)
- **auth/** - Authentication components (LoginForm, RoleGuard)
- **tasks/** - Task-related components
- **sprints/** - Sprint/competition components
- **points/** - Points and leaderboard components
- **audit/** - Audit log components
EOF

cat > src/lib/README.md << 'EOF'
# Library / Utilities

Core utilities and configuration:

- Error handling utilities
- API response helpers
- JWT token utilities
- Validation schemas (Zod)
- Date/time utilities
- RBAC utilities
- Session management
- Email configuration
- Prisma client singleton
EOF

cat > src/services/README.md << 'EOF'
# Services

Business logic layer:

- TaskService - Task CRUD and workflow
- SprintService - Sprint lifecycle management
- PointsService - Points calculation and leaderboard
- EmailService - Email sending and templates
- NotificationService - Notification management
- AuditService - Audit logging and querying
EOF

cat > src/types/README.md << 'EOF'
# TypeScript Type Definitions

Shared TypeScript types, interfaces, and enums used across the application.
EOF

echo "✅ README files created"

# 3. Move root documentation files to docs/
echo "📄 Moving documentation files..."

# Create docs subdirectories if they don't exist
mkdir -p docs/planning
mkdir -p docs/reports
mkdir -p docs/setup

# Move documentation files (only if they exist in root)
[ -f "REORGANIZATION_PLAN.md" ] && mv -f "REORGANIZATION_PLAN.md" "docs/planning/" && echo "  → Moved REORGANIZATION_PLAN.md"
[ -f "REORGANIZATION_SUMMARY.md" ] && mv -f "REORGANIZATION_SUMMARY.md" "docs/planning/" && echo "  → Moved REORGANIZATION_SUMMARY.md"
[ -f "FILE_MOVEMENTS.md" ] && mv -f "FILE_MOVEMENTS.md" "docs/planning/" && echo "  → Moved FILE_MOVEMENTS.md"

[ -f "REORGANIZATION_COMPLETE_REPORT.md" ] && mv -f "REORGANIZATION_COMPLETE_REPORT.md" "docs/reports/" && echo "  → Moved REORGANIZATION_COMPLETE_REPORT.md"
[ -f "REORGANIZATION_EXECUTION_REPORT.md" ] && mv -f "REORGANIZATION_EXECUTION_REPORT.md" "docs/reports/" && echo "  → Moved REORGANIZATION_EXECUTION_REPORT.md"
[ -f "PHASE1_COMPLETE.md" ] && mv -f "PHASE1_COMPLETE.md" "docs/reports/" && echo "  → Moved PHASE1_COMPLETE.md"
[ -f "CLEANUP_STATUS.md" ] && mv -f "CLEANUP_STATUS.md" "docs/reports/" && echo "  → Moved CLEANUP_STATUS.md"

[ -f "EXECUTE_REORGANIZATION.md" ] && mv -f "EXECUTE_REORGANIZATION.md" "docs/setup/" && echo "  → Moved EXECUTE_REORGANIZATION.md"
[ -f "QUICK_REFERENCE.md" ] && mv -f "QUICK_REFERENCE.md" "docs/setup/" && echo "  → Moved QUICK_REFERENCE.md"
[ -f "STEP_BY_STEP.md" ] && mv -f "STEP_BY_STEP.md" "docs/setup/" && echo "  → Moved STEP_BY_STEP.md"

echo "✅ Documentation files organized"

# 4. Move root scripts to scripts/
echo "🔧 Moving script files..."

mkdir -p scripts/utils
mkdir -p scripts/setup

# Move script files (only if they exist in root)
[ -f "EXECUTE_PHASE1_SETUP.sh" ] && mv -f "EXECUTE_PHASE1_SETUP.sh" "scripts/utils/" && echo "  → Moved EXECUTE_PHASE1_SETUP.sh"
[ -f "reorganize_project.sh" ] && mv -f "reorganize_project.sh" "scripts/utils/" && echo "  → Moved reorganize_project.sh"
[ -f "reorganize_files.sh" ] && mv -f "reorganize_files.sh" "scripts/utils/" && echo "  → Moved reorganize_files.sh"
[ -f "execute_moves.sh" ] && mv -f "execute_moves.sh" "scripts/utils/" && echo "  → Moved execute_moves.sh"
[ -f "setup_manual.sh" ] && mv -f "setup_manual.sh" "scripts/setup/" && echo "  → Moved setup_manual.sh"

[ -f "cleanup.sh" ] && mv -f "cleanup.sh" "scripts/utils/" && echo "  → Moved cleanup.sh"
[ -f "cleanup_duplicates.sh" ] && mv -f "cleanup_duplicates.sh" "scripts/utils/" && echo "  → Moved cleanup_duplicates.sh"
[ -f "cleanup_project.sh" ] && mv -f "cleanup_project.sh" "scripts/utils/" && echo "  → Moved cleanup_project.sh"
[ -f "final_cleanup.sh" ] && mv -f "final_cleanup.sh" "scripts/utils/" && echo "  → Moved final_cleanup.sh"
[ -f "execute_cleanup.sh" ] && mv -f "execute_cleanup.sh" "scripts/utils/" && echo "  → Moved execute_cleanup.sh"
[ -f "do_cleanup.py" ] && mv -f "do_cleanup.py" "scripts/utils/" && echo "  → Moved do_cleanup.py"

echo "✅ Script files organized"

# 5. Clean up temporary files
echo "🧹 Cleaning up temporary files..."
[ -f ".cleanup_files.txt" ] && rm -f ".cleanup_files.txt" && echo "  → Removed .cleanup_files.txt"

echo "✅ Temporary files removed"

# 6. Final structure verification
echo ""
echo "📊 Final Project Structure:"
echo ""
tree -L 3 -I 'node_modules|.git' --dirsfirst || ls -la

echo ""
echo "✨ Reorganization complete!"
echo ""
echo "📋 Summary:"
echo "  ✓ Created src/ directory structure"
echo "  ✓ Created component subdirectories (ui, layout, auth, tasks, sprints, points, audit)"
echo "  ✓ Created lib/, services/, types/ directories"
echo "  ✓ Moved documentation files to docs/"
echo "  ✓ Moved script files to scripts/"
echo "  ✓ Cleaned up temporary files"
echo "  ✓ Added README files to key directories"
echo ""
echo "🎯 Next steps:"
echo "  1. Review the new structure"
echo "  2. Run: git status"
echo "  3. Run: npm test && npm run lint"
echo "  4. Commit the reorganization: git add -A && git commit -m 'Reorganize project structure'"
echo ""
