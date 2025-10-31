#!/usr/bin/env python3
import os
import shutil
from pathlib import Path

os.chdir('/Users/rogercox/task-tracker')

# Files to delete from root (duplicates that have been moved to docs)
duplicates = [
    'PHASE1_COMPLETE.md',
    'REORGANIZATION_COMPLETE_REPORT.md',
    'REORGANIZATION_EXECUTION_REPORT.md',
    'STEP_BY_STEP.md',
    'EXECUTE_REORGANIZATION.md',
    'QUICK_REFERENCE.md',
    'REORGANIZATION_PLAN.md',
    'FILE_MOVEMENTS.md',
    'REORGANIZATION_SUMMARY.md',
    'reorganize_files.sh',
    'execute_moves.sh',
    'cleanup.sh',
]

print("=== Deleting duplicate files from root ===")
for file in duplicates:
    path = Path(file)
    if path.exists():
        path.unlink()
        print(f"✓ Deleted {file}")
    else:
        print(f"- Skipped {file} (not found)")

# Scripts to move
script_moves = [
    ('setup_manual.sh', 'scripts/setup/'),
    ('reorganize_project.sh', 'scripts/utils/'),
    ('EXECUTE_PHASE1_SETUP.sh', 'scripts/utils/'),
]

print("\n=== Moving scripts to proper locations ===")
for src, dest_dir in script_moves:
    src_path = Path(src)
    dest_path = Path(dest_dir)

    if src_path.exists():
        dest_path.mkdir(parents=True, exist_ok=True)
        try:
            shutil.move(str(src_path), str(dest_path / src_path.name))
            print(f"✓ Moved {src} → {dest_dir}")
        except Exception as e:
            print(f"✗ Failed to move {src}: {e}")
    else:
        print(f"- Skipped {src} (not found)")

# Verify cleanup
print("\n=== Remaining .md files in root ===")
md_files = list(Path('.').glob('*.md'))
essential_files = {'README.md', 'CLAUDE.md', 'Cox Cup PRD.md'}
remaining = [f.name for f in md_files if f.name not in essential_files]

if remaining:
    for f in remaining:
        print(f"  {f}")
else:
    print("Only essential files remain")
    for f in essential_files:
        if Path(f).exists():
            print(f"  {f}")

print("\n=== Remaining .sh files in root ===")
sh_files = list(Path('.').glob('*.sh'))
if sh_files:
    for f in sh_files:
        print(f"  {f.name}")
else:
    print("No scripts in root")

print("\n=== Cleanup complete! ===")
