# Cox House Cup - Task Tracker

A gamified family web app that turns household chores and projects into a competitive, point-based system with sprint competitions and prizes.

## Overview

The Cox House Cup allows children to suggest or claim tasks, earn points upon parent approval, and compete in sprint-based competitions for rewards. Parents moderate all activities with email notifications, one-click approvals, and comprehensive task management.

**Status**: Development Ready
**Version**: 1.0
**Stack**: Next.js 14, TypeScript, React 18, Tailwind CSS, Prisma, PostgreSQL, NextAuth

## Quick Start

### Prerequisites

- Node.js 20+ and npm
- PostgreSQL (will be containerized with Docker)
- Git

### Initial Setup

```bash
# Clone the repository
cd /Users/rogercox/task-tracker

# Run setup scripts
./scripts/setup/setup_t001.sh    # Initialize Next.js 14
./scripts/setup/setup_t002.sh    # Configure Prisma

# Install dependencies (if not already done)
npm install

# Validate setup
./scripts/utils/validate_phase1.sh
```

For detailed setup instructions, see [docs/setup/SETUP_T001_T002.md](docs/setup/SETUP_T001_T002.md)

### Development

```bash
# Start development server
npm run dev

# Run tests
npm test

# Run linter
npm run lint

# Build for production
npm run build
```

## Project Structure

```
/Users/rogercox/task-tracker/
├── app/                        # Next.js App Router
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Home page
│   └── globals.css            # Global styles
├── docs/                       # Documentation
│   ├── setup/                 # Setup guides
│   ├── reports/               # Progress reports
│   └── README.md              # Documentation index
├── scripts/                    # Executable scripts
│   ├── setup/                 # Setup scripts
│   ├── utils/                 # Utility scripts
│   └── README.md              # Scripts usage guide
├── specs/                      # Feature specifications
│   ├── 001-cox-house-cup/     # Main feature spec
│   └── 002-house-theme-selector/  # Theme selector spec
├── tests/                      # Test files
│   ├── unit/                  # Unit tests
│   ├── integration/           # Integration tests
│   └── e2e/                   # End-to-end tests
├── prisma/                     # Prisma ORM
│   └── schema.prisma          # Database schema
├── CLAUDE.md                   # Development guidelines
├── Cox Cup PRD.md              # Product Requirements Document
├── README.md                   # This file
└── [config files]              # Various configuration files
```

## Key Features

### For Children
- Suggest new tasks with descriptions and photos
- View and claim parent-created tasks
- Mark tasks as complete
- Track points and sprint standings
- View prizes and countdowns

### For Parents
- Receive email notifications for task suggestions
- One-click approval/rejection from email
- Create and assign tasks directly
- Review completed tasks in person
- Manage sprints and prizes
- Adjust points and reassign tasks

### System Features
- Transactional email with one-click actions
- Automatic point calculations for shared tasks
- Audit logs for all actions
- Sprint-based leaderboards
- Responsive design with Tailwind CSS

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript 5.x
- **UI Library**: React 18
- **Styling**: Tailwind CSS 3.x
- **Database**: PostgreSQL (via Docker)
- **ORM**: Prisma 5.x
- **Authentication**: NextAuth 5.x
- **Email**: NodeMailer
- **Testing**: Vitest (unit), Playwright (E2E)
- **Deployment**: Docker Compose on Unraid

## Documentation

- **[Documentation Index](docs/README.md)** - All project documentation
- **[Scripts Guide](scripts/README.md)** - Script usage and workflows
- **[Setup Guide](docs/setup/SETUP_T001_T002.md)** - Initial setup instructions
- **[Testing Setup](docs/setup/TESTING_SETUP_T009_T010.md)** - Test framework setup
- **[Development Guidelines](CLAUDE.md)** - Code style and conventions
- **[Product Requirements](Cox Cup PRD.md)** - Full PRD document

## Development Phases

### Phase 1: Project Foundation (T001-T010)
- ✅ Next.js 14 initialization with TypeScript
- ✅ Prisma configuration with PostgreSQL
- 🔄 ESLint, Prettier, and Tailwind configuration
- 🔄 Testing setup (Vitest, Playwright)

### Phase 2: Foundational Infrastructure (T011-T030)
- Database schema design
- Docker Compose setup
- Authentication with NextAuth
- Base UI components

### Phase 3: Core Features (T031-T060)
- Task management system
- User roles and permissions
- Point tracking
- Email notifications

### Phase 4: Sprint System & Prizes (T061-T080)
- Sprint creation and management
- Leaderboards
- Prize configuration

### Phase 5: Polish & Production (T081-T100)
- Performance optimization
- Security hardening
- Production deployment
- Monitoring and logging

## Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm start                # Start production server

# Quality
npm run lint             # Run ESLint
npm test                 # Run Vitest tests
npm run test:e2e         # Run Playwright E2E tests

# Database
npm run db:migrate       # Run Prisma migrations
npm run db:generate      # Generate Prisma Client
npm run db:push          # Push schema to database
npm run db:studio        # Open Prisma Studio
npm run db:seed          # Seed database
```

## Contributing

This is a private family project. For development guidelines, see [CLAUDE.md](CLAUDE.md).

## Recent Changes

- **2025-10-30**: Project structure reorganization
  - Moved documentation to `docs/` directory
  - Moved scripts to `scripts/` directory
  - Created comprehensive README files
  - Organized setup and utility scripts

## Support

For setup issues, refer to:
- [Setup documentation](docs/setup/)
- [Validation reports](docs/reports/)
- [Scripts guide](scripts/README.md)

## License

Private family project - All rights reserved

---

**Project Owner**: Roger Cox
**Last Updated**: 2025-10-30
**Development Status**: Phase 1 - Foundation Setup
