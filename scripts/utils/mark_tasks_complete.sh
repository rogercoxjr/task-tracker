#!/bin/bash
set -e

TASKS_FILE="/Users/rogercox/task-tracker/specs/001-cox-house-cup/tasks.md"

echo "Marking T001-T002 as complete in tasks.md..."

# Backup original file
cp "$TASKS_FILE" "$TASKS_FILE.backup"

# Update T001 (line 23)
sed -i '' '23s/- \[ \] T001/- [X] T001/' "$TASKS_FILE"

# Update T002 (line 24)
sed -i '' '24s/- \[ \] T002/- [X] T002/' "$TASKS_FILE"

echo "Tasks marked complete!"
echo "Backup saved to: $TASKS_FILE.backup"
echo ""
echo "Changes made:"
grep -n "T001\|T002" "$TASKS_FILE" | head -2
