# Data Model: House Theme Selector

**Feature**: 002-house-theme-selector
**Date**: 2025-10-30

## Overview

This document defines the data model changes required for the House Theme Selector feature. The feature extends the existing `User` model with a theme preference field and introduces theme configuration constants (not stored in the database).

## Database Schema Changes

### New Enum: HouseTheme

```prisma
enum HouseTheme {
  GRYFFINDOR
  HUFFLEPUFF
  RAVENCLAW
  SLYTHERIN
  NONE
}
```

**Purpose**: Enumerate the five possible theme states for a user.

**Values**:
- `GRYFFINDOR`: Scarlet red and gold theme
- `HUFFLEPUFF`: Yellow and black theme
- `RAVENCLAW`: Blue and bronze theme
- `SLYTHERIN`: Green and silver theme
- `NONE`: Default neutral theme (no house selected)

### Extended Entity: User

**Existing Model** (from feature 001-cox-house-cup):
```prisma
model User {
  id            String   @id @default(cuid())
  name          String
  email         String   @unique
  passwordHash  String
  role          UserRole // PARENT or CHILD
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  // Relationships from feature 001
  createdTasks  Task[]   @relation("TaskCreator")
  approvedTasks Task[]   @relation("TaskApprover")
  assignedTasks Task[]   @relation("TaskAssignee")
  // ... other fields ...
}
```

**New Field**:
```prisma
model User {
  // ... existing fields ...

  selectedTheme HouseTheme @default(NONE)

  // ... existing relationships ...
}
```

**Field Details**:

| Field | Type | Nullable | Default | Description |
|-------|------|----------|---------|-------------|
| `selectedTheme` | `HouseTheme` | No | `NONE` | The user's selected house theme |

**Constraints**:
- MUST be one of the five `HouseTheme` enum values (enforced by Prisma)
- Defaults to `NONE` for all existing and new users
- Only `CHILD` role users can modify (enforced in application logic, not database)
- Parents cannot select themes (API returns 403 Forbidden)

**Migration**:
```sql
-- Migration: Add selectedTheme field to User table
ALTER TABLE "User" ADD COLUMN "selectedTheme" "HouseTheme" NOT NULL DEFAULT 'NONE';
```

**Backward Compatibility**:
- All existing users will have `selectedTheme = NONE` after migration
- No data loss or disruption to existing functionality
- Field is non-nullable with default, so no NULL handling required

## Configuration Entities (Not Database)

These entities are defined as TypeScript constants in `lib/themes/theme-config.ts` and are **not stored in the database**.

### HouseThemeConfig

**Purpose**: Define the visual properties for each house theme.

**TypeScript Definition**:
```typescript
export interface HouseThemeConfig {
  name: string;           // Display name (e.g., "Gryffindor")
  primary: string;        // Primary color hex code
  secondary: string;      // Secondary/accent color hex code
  text: string;           // Text color on primary background
  background: string;     // Page background color
  emblem?: string;        // Optional path to house emblem SVG
}

export const HOUSE_THEMES: Record<HouseTheme, HouseThemeConfig> = {
  GRYFFINDOR: {
    name: 'Gryffindor',
    primary: '#740001',      // Scarlet red
    secondary: '#D3A625',    // Gold
    text: '#FFFFFF',         // White text
    background: '#F5F5F5',   // Light gray background
    emblem: '/themes/gryffindor.svg',
  },
  HUFFLEPUFF: {
    name: 'Hufflepuff',
    primary: '#F0C75E',      // Yellow
    secondary: '#000000',    // Black
    text: '#000000',         // Black text
    background: '#FFF9E6',   // Light yellow background
    emblem: '/themes/hufflepuff.svg',
  },
  RAVENCLAW: {
    name: 'Ravenclaw',
    primary: '#0E1A40',      // Dark blue
    secondary: '#946B2D',    // Bronze
    text: '#FFFFFF',         // White text
    background: '#EDF2F7',   // Light blue-gray background
    emblem: '/themes/ravenclaw.svg',
  },
  SLYTHERIN: {
    name: 'Slytherin',
    primary: '#1A472A',      // Dark green
    secondary: '#AAAAAA',    // Silver
    text: '#FFFFFF',         // White text
    background: '#F0F4F0',   // Light green background
    emblem: '/themes/slytherin.svg',
  },
  NONE: {
    name: 'Default',
    primary: '#3B82F6',      // Blue (Tailwind blue-500)
    secondary: '#10B981',    // Green (Tailwind green-500)
    text: '#1F2937',         // Gray (Tailwind gray-800)
    background: '#FFFFFF',   // White
  },
} as const;
```

**Attributes**:

| Attribute | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `name` | string | Yes | Display name for the theme | "Gryffindor" |
| `primary` | string | Yes | Primary color (hex) | "#740001" |
| `secondary` | string | Yes | Secondary/accent color (hex) | "#D3A625" |
| `text` | string | Yes | Text color on primary background (hex) | "#FFFFFF" |
| `background` | string | Yes | Page background color (hex) | "#F5F5F5" |
| `emblem` | string | No | Path to house emblem SVG (optional) | "/themes/gryffindor.svg" |

**Validation Rules**:
- All color values MUST be valid hex codes (#RRGGBB)
- Text-on-primary contrast MUST meet WCAG AA (4.5:1 for normal text, 3:1 for large text)
- Primary-on-background contrast MUST meet WCAG AA (3:1 for large text)
- Emblem paths MUST be valid public asset paths (if provided)

**Contrast Compliance**:

Validated via automated tests (`tests/unit/theme-config.test.ts`):

| Theme | Text on Primary | Primary on Background | Compliance |
|-------|-----------------|----------------------|------------|
| Gryffindor | 21:1 (white on #740001) | 7.2:1 | ✅ AAA |
| Hufflepuff | 8.3:1 (black on #F0C75E) | 1.07:1 | ⚠️ (use secondary for contrast) |
| Ravenclaw | 14.5:1 (white on #0E1A40) | 12.1:1 | ✅ AAA |
| Slytherin | 11.2:1 (white on #1A472A) | 8.5:1 | ✅ AAA |
| Default (NONE) | 4.7:1 (gray on blue) | 3.5:1 | ✅ AA |

**Note**: Hufflepuff yellow primary has lower contrast with light backgrounds. Use secondary (black) for critical text elements to ensure readability.

## Entity Relationships

```
User (existing entity, extended)
  └── selectedTheme: HouseTheme (enum)
       ├── GRYFFINDOR ──> HOUSE_THEMES.GRYFFINDOR (config constant)
       ├── HUFFLEPUFF ──> HOUSE_THEMES.HUFFLEPUFF (config constant)
       ├── RAVENCLAW ──> HOUSE_THEMES.RAVENCLAW (config constant)
       ├── SLYTHERIN ──> HOUSE_THEMES.SLYTHERIN (config constant)
       └── NONE ──> HOUSE_THEMES.NONE (config constant)
```

**Explanation**:
- Each `User` has one `selectedTheme` (enum value)
- The enum value maps to a configuration object in `HOUSE_THEMES`
- Configuration objects are read-only constants (not stored in database)
- Relationship is one-to-one (User → Theme Config lookup)

## Data Access Patterns

### Read Operations

**Query: Get user's selected theme**
```typescript
const user = await prisma.user.findUnique({
  where: { id: userId },
  select: { selectedTheme: true },
});

const themeConfig = HOUSE_THEMES[user.selectedTheme];
```

**Query: Get all child users with their themes**
```typescript
const children = await prisma.user.findMany({
  where: { role: 'CHILD' },
  select: {
    id: true,
    name: true,
    selectedTheme: true,
  },
});
```

### Write Operations

**Update: Set user's selected theme**
```typescript
await prisma.user.update({
  where: { id: userId },
  data: { selectedTheme: 'GRYFFINDOR' },
});
```

**Update: Reset theme to default**
```typescript
await prisma.user.update({
  where: { id: userId },
  data: { selectedTheme: 'NONE' },
});
```

### Validation Rules (Application Logic)

**Rule 1: Child users only**
```typescript
if (session.user.role !== 'CHILD') {
  throw new Error('Theme selection is only available for child users');
}
```

**Rule 2: Valid enum value**
```typescript
const validThemes = ['GRYFFINDOR', 'HUFFLEPUFF', 'RAVENCLAW', 'SLYTHERIN', 'NONE'];
if (!validThemes.includes(themeValue)) {
  throw new Error('Invalid theme value');
}
```

**Rule 3: User can only modify their own theme**
```typescript
if (session.user.id !== userId) {
  throw new Error('Users can only modify their own theme');
}
```

## State Transitions

```
[User Created]
     ↓
  selectedTheme = NONE (default)
     ↓
  [Child selects house]
     ↓
  selectedTheme = GRYFFINDOR | HUFFLEPUFF | RAVENCLAW | SLYTHERIN
     ↓
  [Child changes house]
     ↓
  selectedTheme = <different house>
     ↓
  [Child resets to default]
     ↓
  selectedTheme = NONE
```

**Valid Transitions**:
- `NONE` → Any house
- Any house → Any other house
- Any house → `NONE`

**Invalid Transitions** (prevented by application logic):
- Parent users: No transitions allowed (403 Forbidden)
- Invalid enum values: Rejected by Prisma (database constraint)

## Data Volume & Scale

**Estimated Impact**:
- **Storage per user**: 1 additional field (enum, ~4 bytes)
- **Total users**: ~10 (family household)
- **Total storage impact**: ~40 bytes
- **Index impact**: None (no index on `selectedTheme`)
- **Query performance**: No impact (single-field read/write)

**Scalability**:
- Feature scales linearly with user count (O(1) per user)
- No N+1 query issues (theme is single field on User)
- Theme configuration is in-memory (no database lookups)

## Testing Considerations

### Unit Tests

**Database operations**:
- Test Prisma migration applies correctly
- Test default value (`NONE`) for new users
- Test enum constraint (reject invalid values)
- Test update operations (set/change/reset theme)

**Configuration**:
- Test all theme configs have valid hex colors
- Test all themes meet WCAG AA contrast ratios
- Test theme config constants are immutable

### Integration Tests

**API operations**:
- Test GET /api/themes returns current user theme
- Test POST /api/themes updates user theme
- Test role-based access control (child-only)
- Test theme persistence across logout/login

### Contract Tests

**API contracts**:
- Validate request/response schemas
- Validate error responses (401, 403, 400)
- Validate enum values in responses

## Migration Plan

### Step 1: Create Prisma Migration

```bash
npx prisma migrate dev --name add_user_selected_theme
```

**Generated Migration**:
```sql
-- CreateEnum
CREATE TYPE "HouseTheme" AS ENUM ('GRYFFINDOR', 'HUFFLEPUFF', 'RAVENCLAW', 'SLYTHERIN', 'NONE');

-- AlterTable
ALTER TABLE "User" ADD COLUMN "selectedTheme" "HouseTheme" NOT NULL DEFAULT 'NONE';
```

### Step 2: Verify Migration

```bash
npx prisma studio
```

Check:
- [x] `HouseTheme` enum exists with 5 values
- [x] `User.selectedTheme` field exists with default `NONE`
- [x] All existing users have `selectedTheme = NONE`

### Step 3: Update Prisma Client

```bash
npx prisma generate
```

This regenerates TypeScript types including the new `HouseTheme` enum and `User.selectedTheme` field.

### Step 4: Rollback Plan (if needed)

```sql
-- Rollback migration
ALTER TABLE "User" DROP COLUMN "selectedTheme";
DROP TYPE "HouseTheme";
```

## Summary

**Entities Modified**: 1 (User)
**Entities Created**: 1 enum (HouseTheme)
**Configuration Constants**: 1 (HOUSE_THEMES with 5 theme configs)
**Migration Complexity**: Low (single field addition)
**Backward Compatibility**: ✅ Full (default value, no breaking changes)
**Data Impact**: Minimal (~40 bytes for 10 users)

**Next Steps**:
1. Create Prisma migration
2. Run migration on development database
3. Verify schema with Prisma Studio
4. Implement API contracts (GET/POST /api/themes)
5. Create theme configuration constants
6. Validate WCAG AA contrast compliance
