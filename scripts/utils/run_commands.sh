#!/bin/bash
set -e

cd /Users/rogercox/task-tracker

# Try to checkout the branch, or continue with the environment variable fallback
git checkout 002-house-theme-selector 2>&1 || true

# Export the feature name for the script to use
export SPECIFY_FEATURE="002-house-theme-selector"

# Run the setup-plan script with JSON output
.specify/scripts/bash/setup-plan.sh --json
