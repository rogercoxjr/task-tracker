# Task Tracker Scripts

This directory contains all executable scripts for the task-tracker project, organized by purpose.

## Directory Structure

```
scripts/
├── setup/          # Setup and initialization scripts
├── utils/          # Utility and helper scripts
└── README.md       # This file
```

## Setup Scripts

Located in `scripts/setup/`:

These scripts initialize and configure the development environment:

- **setup_t001.sh** - Initialize Next.js 14 project with TypeScript
  ```bash
  cd /Users/rogercox/task-tracker
  ./scripts/setup/setup_t001.sh
  ```

- **setup_t002.sh** - Configure Prisma with PostgreSQL
  ```bash
  cd /Users/rogercox/task-tracker
  ./scripts/setup/setup_t002.sh
  ```

- **setup_t009_t010.sh** - Setup Vitest and Playwright for testing
  ```bash
  cd /Users/rogercox/task-tracker
  ./scripts/setup/setup_t009_t010.sh
  ```

## Utility Scripts

Located in `scripts/utils/`:

These scripts provide helpful utilities for development and validation:

### Validation

- **validate_phase1.sh** - Validate Phase 1 setup completion
  ```bash
  cd /Users/rogercox/task-tracker
  ./scripts/utils/validate_phase1.sh
  ```

### Task Management

- **mark_tasks_complete.sh** - Mark completed tasks in tasks.md
  ```bash
  cd /Users/rogercox/task-tracker
  ./scripts/utils/mark_tasks_complete.sh
  ```

### Execution Helpers

- **run_setup.sh** - Run setup scripts with configuration
  ```bash
  cd /Users/rogercox/task-tracker
  ./scripts/utils/run_setup.sh
  ```

- **execute_commands.sh** - Execute multiple commands in sequence
  ```bash
  cd /Users/rogercox/task-tracker
  ./scripts/utils/execute_commands.sh
  ```

- **run_commands.sh** - Run commands from configuration
  ```bash
  cd /Users/rogercox/task-tracker
  ./scripts/utils/run_commands.sh
  ```

- **run_and_report.sh** - Run commands and generate report
  ```bash
  cd /Users/rogercox/task-tracker
  ./scripts/utils/run_and_report.sh
  ```

- **run_phase1_setup.sh** - Execute complete Phase 1 setup
  ```bash
  cd /Users/rogercox/task-tracker
  ./scripts/utils/run_phase1_setup.sh
  ```

- **execute_phase1_now.sh** - Execute Phase 1 setup immediately
  ```bash
  cd /Users/rogercox/task-tracker
  ./scripts/utils/execute_phase1_now.sh
  ```

## Usage Guidelines

### Making Scripts Executable

All scripts in this directory should be executable. If you encounter permission issues:

```bash
chmod +x scripts/setup/*.sh
chmod +x scripts/utils/*.sh
```

### Running Scripts

Always run scripts from the project root directory:

```bash
cd /Users/rogercox/task-tracker
./scripts/setup/setup_t001.sh
```

### Script Naming Convention

- `setup_*.sh` - Initialization and configuration scripts
- `validate_*.sh` - Validation and verification scripts
- `run_*.sh` - Execution and orchestration scripts
- `execute_*.sh` - Direct execution scripts
- `mark_*.sh` - Task management scripts

### Adding New Scripts

When adding new scripts:

1. Place setup scripts in `scripts/setup/`
2. Place utility scripts in `scripts/utils/`
3. Make scripts executable: `chmod +x script_name.sh`
4. Update this README to document the script
5. Use descriptive names that indicate purpose
6. Include help text in the script (echo usage when run with -h)

## Common Workflows

### Initial Project Setup

```bash
cd /Users/rogercox/task-tracker
./scripts/setup/setup_t001.sh    # Initialize Next.js
./scripts/setup/setup_t002.sh    # Configure Prisma
./scripts/utils/validate_phase1.sh  # Validate setup
```

### Testing Setup

```bash
cd /Users/rogercox/task-tracker
./scripts/setup/setup_t009_t010.sh  # Setup test frameworks
npm test                             # Run tests
```

### Validation and Reporting

```bash
cd /Users/rogercox/task-tracker
./scripts/utils/validate_phase1.sh    # Validate Phase 1
./scripts/utils/run_and_report.sh     # Generate report
```

## Troubleshooting

### Permission Denied

If you see "Permission denied" when running a script:

```bash
chmod +x scripts/setup/script_name.sh
```

### Command Not Found

Ensure you're running scripts from the project root:

```bash
cd /Users/rogercox/task-tracker
./scripts/setup/script_name.sh
```

### Script Errors

Check the script output for error messages. Most scripts use `set -e` to exit on errors.

## Related Documentation

- **Setup guides**: `/Users/rogercox/task-tracker/docs/setup/` - Detailed setup instructions
- **Reports**: `/Users/rogercox/task-tracker/docs/reports/` - Validation and progress reports
- **Project overview**: `/Users/rogercox/task-tracker/README.md` - Main project documentation
- **Development guidelines**: `/Users/rogercox/task-tracker/CLAUDE.md` - Code style and conventions

## Questions?

- For script usage questions, refer to this README
- For setup instructions, see the docs/setup/ directory
- For validation reports, see the docs/reports/ directory
