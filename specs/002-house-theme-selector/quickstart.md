# Quickstart: House Theme Selector

**Feature**: 002-house-theme-selector
**Date**: 2025-10-30

## Overview

This guide shows you how to select and apply a Harry Potter house theme to personalize your Cox House Cup interface. Child users can choose from four iconic houses (Gryffindor, Hufflepuff, Ravenclaw, Slytherin) to customize their colors and styling.

## For Users (Children)

### Prerequisites

- Cox House Cup application is running
- You have a child user account
- You are logged in to the application

### Selecting Your House Theme

#### Step 1: Access the Theme Selector

There are two ways to open the house selector:

**Option A: Header Icon (Quick Access)**
1. Look at the top-right corner of any page
2. Click the house/wand icon (🏛️)
3. The house selector modal will open

**Option B: Settings Page**
1. Click your profile avatar in the header
2. Select "Settings" from the dropdown menu
3. Find the "Theme" section
4. Click "Choose House"

#### Step 2: Choose Your House

You'll see four colorful house options:

1. **Gryffindor** (Scarlet Red & Gold)
   - The house of bravery and courage
   - Primary color: Deep scarlet red
   - Accent color: Shimmering gold

2. **Hufflepuff** (Yellow & Black)
   - The house of loyalty and hard work
   - Primary color: Bright yellow
   - Accent color: Bold black

3. **Ravenclaw** (Blue & Bronze)
   - The house of wisdom and learning
   - Primary color: Deep blue
   - Accent color: Rich bronze

4. **Slytherin** (Green & Silver)
   - The house of ambition and cunning
   - Primary color: Dark green
   - Accent color: Shiny silver

**Click on the house you want to represent!**

#### Step 3: See Your Theme in Action

**Instant Results**:
- The UI updates immediately with your house colors
- No page refresh needed
- No loading spinner - the change is instant!

**What Changes**:
- Header and navigation bar colors
- Button colors and hover states
- Task cards and backgrounds
- Leaderboard highlights
- Sprint countdown styling
- All interactive elements

**What Stays the Same**:
- Your points and tasks
- Your leaderboard position
- All functionality

#### Step 4: Verify Persistence

Your theme is saved automatically. To confirm:

1. Navigate to a different page (Dashboard, Tasks, Leaderboard)
   - Notice your house theme is applied everywhere

2. Log out and log back in
   - Your theme is still active!

3. Open the app on a different device or browser
   - Log in with the same account
   - Your theme follows you across devices

### Changing Your Theme

You can change your house theme anytime:

1. Open the house selector again (header icon or Settings)
2. Click a different house
3. The new theme replaces the old one instantly

**Examples**:
- Change from Gryffindor to Ravenclaw: Click Ravenclaw
- Try all houses to see which you like best
- Switch as often as you want - there's no limit!

### Resetting to Default

If you want to go back to the neutral default theme:

1. Open the house selector
2. Click "Default Theme" or "None" at the bottom
3. The UI returns to the standard appearance

**When to Reset**:
- You're not sure which house to choose
- You prefer the default colors
- You want to start fresh

## For Developers

### Local Setup

#### Prerequisites

- Node.js 18+ installed
- PostgreSQL database running
- Cox House Cup repository cloned
- Dependencies installed (`npm install`)

#### Step 1: Run Database Migration

Add the `selectedTheme` field to the User model:

```bash
# Generate and apply the migration
npx prisma migrate dev --name add_user_selected_theme

# Verify the migration
npx prisma studio
```

**Expected Result**:
- `HouseTheme` enum exists with 5 values (GRYFFINDOR, HUFFLEPUFF, RAVENCLAW, SLYTHERIN, NONE)
- `User` table has `selectedTheme` column with default `NONE`

#### Step 2: Create Theme Configuration

Create `lib/themes/theme-config.ts`:

```typescript
export type HouseTheme = 'GRYFFINDOR' | 'HUFFLEPUFF' | 'RAVENCLAW' | 'SLYTHERIN' | 'NONE';

export interface HouseThemeConfig {
  name: string;
  primary: string;
  secondary: string;
  text: string;
  background: string;
  emblem?: string;
}

export const HOUSE_THEMES: Record<HouseTheme, HouseThemeConfig> = {
  GRYFFINDOR: {
    name: 'Gryffindor',
    primary: '#740001',      // Scarlet red
    secondary: '#D3A625',    // Gold
    text: '#FFFFFF',         // White
    background: '#F5F5F5',   // Light gray
    emblem: '/themes/gryffindor.svg',
  },
  HUFFLEPUFF: {
    name: 'Hufflepuff',
    primary: '#F0C75E',      // Yellow
    secondary: '#000000',    // Black
    text: '#000000',         // Black
    background: '#FFF9E6',   // Light yellow
    emblem: '/themes/hufflepuff.svg',
  },
  RAVENCLAW: {
    name: 'Ravenclaw',
    primary: '#0E1A40',      // Blue
    secondary: '#946B2D',    // Bronze
    text: '#FFFFFF',         // White
    background: '#EDF2F7',   // Light blue
    emblem: '/themes/ravenclaw.svg',
  },
  SLYTHERIN: {
    name: 'Slytherin',
    primary: '#1A472A',      // Green
    secondary: '#AAAAAA',    // Silver
    text: '#FFFFFF',         // White
    background: '#F0F4F0',   // Light green
    emblem: '/themes/slytherin.svg',
  },
  NONE: {
    name: 'Default',
    primary: '#3B82F6',      // Blue
    secondary: '#10B981',    // Green
    text: '#1F2937',         // Dark gray
    background: '#FFFFFF',   // White
  },
} as const;
```

#### Step 3: Configure Tailwind CSS

Update `tailwind.config.js` to support CSS variables:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: 'rgb(var(--color-primary) / <alpha-value>)',
        secondary: 'rgb(var(--color-secondary) / <alpha-value>)',
        'theme-text': 'rgb(var(--color-text) / <alpha-value>)',
        'theme-bg': 'rgb(var(--color-background) / <alpha-value>)',
      },
    },
  },
};
```

Add CSS variables to `app/globals.css`:

```css
:root,
[data-theme="NONE"] {
  --color-primary: 59 130 246;
  --color-secondary: 16 185 129;
  --color-text: 31 41 55;
  --color-background: 255 255 255;
}

[data-theme="GRYFFINDOR"] {
  --color-primary: 116 0 1;
  --color-secondary: 211 166 37;
  --color-text: 255 255 255;
  --color-background: 245 245 245;
}

[data-theme="HUFFLEPUFF"] {
  --color-primary: 240 199 94;
  --color-secondary: 0 0 0;
  --color-text: 0 0 0;
  --color-background: 255 249 230;
}

[data-theme="RAVENCLAW"] {
  --color-primary: 14 26 64;
  --color-secondary: 148 107 45;
  --color-text: 255 255 255;
  --color-background: 237 242 247;
}

[data-theme="SLYTHERIN"] {
  --color-primary: 26 71 42;
  --color-secondary: 170 170 170;
  --color-text: 255 255 255;
  --color-background: 240 244 240;
}
```

#### Step 4: Implement API Routes

Create `app/api/themes/route.ts`:

```typescript
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/db';
import { NextResponse } from 'next/server';

const VALID_THEMES = ['GRYFFINDOR', 'HUFFLEPUFF', 'RAVENCLAW', 'SLYTHERIN', 'NONE'];

export async function GET() {
  const session = await getServerSession();
  if (!session?.user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }
  if (session.user.role !== 'CHILD') {
    return NextResponse.json(
      { error: 'Theme selection is only available for child users' },
      { status: 403 }
    );
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { selectedTheme: true },
  });

  return NextResponse.json({ theme: user?.selectedTheme || 'NONE' });
}

export async function POST(request: Request) {
  const session = await getServerSession();
  if (!session?.user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }
  if (session.user.role !== 'CHILD') {
    return NextResponse.json(
      { error: 'Theme selection is only available for child users' },
      { status: 403 }
    );
  }

  const { theme } = await request.json();
  if (!VALID_THEMES.includes(theme)) {
    return NextResponse.json({ error: 'Invalid theme value' }, { status: 400 });
  }

  await prisma.user.update({
    where: { id: session.user.id },
    data: { selectedTheme: theme },
  });

  return NextResponse.json({ theme, updated: true });
}
```

### Testing the Feature

#### Manual Testing

1. **Login as a child user**
   ```bash
   npm run dev
   # Navigate to http://localhost:3000
   # Login with child account
   ```

2. **Test theme selection**
   - Open house selector
   - Click Gryffindor
   - Verify UI updates with red/gold colors

3. **Test theme persistence**
   - Log out
   - Log back in
   - Verify Gryffindor theme is still active

4. **Test theme changing**
   - Open selector again
   - Switch to Ravenclaw
   - Verify UI updates to blue/bronze

#### API Testing with cURL

```bash
# Get current theme
curl -X GET http://localhost:3000/api/themes \
  -H "Cookie: next-auth.session-token=YOUR_SESSION_TOKEN"

# Expected response:
# {"theme":"GRYFFINDOR"}

# Set theme to Slytherin
curl -X POST http://localhost:3000/api/themes \
  -H "Content-Type: application/json" \
  -H "Cookie: next-auth.session-token=YOUR_SESSION_TOKEN" \
  -d '{"theme":"SLYTHERIN"}'

# Expected response:
# {"theme":"SLYTHERIN","updated":true}

# Reset to default
curl -X POST http://localhost:3000/api/themes \
  -H "Content-Type: application/json" \
  -H "Cookie: next-auth.session-token=YOUR_SESSION_TOKEN" \
  -d '{"theme":"NONE"}'

# Expected response:
# {"theme":"NONE","updated":true}
```

#### Automated Testing

Run the contract tests:

```bash
# Run contract tests for theme API
npm test tests/contract/theme-api.test.ts

# Run integration tests for theme selection flow
npx playwright test tests/integration/theme-selection.spec.ts

# Run accessibility tests (WCAG AA compliance)
npx playwright test tests/integration/theme-accessibility.spec.ts
```

### Troubleshooting

#### Theme Not Persisting

**Symptom**: Theme resets to default after logout/login

**Causes**:
1. Database migration not applied
2. Prisma client not regenerated
3. Session callback not loading selectedTheme

**Solution**:
```bash
# Re-run migration
npx prisma migrate dev

# Regenerate Prisma client
npx prisma generate

# Verify NextAuth session callback includes selectedTheme
# Check app/api/auth/[...nextauth]/route.ts
```

#### Theme Not Applying Visually

**Symptom**: Theme selection succeeds but UI colors don't change

**Causes**:
1. CSS variables not defined in globals.css
2. `data-theme` attribute not set on HTML element
3. Tailwind config not extended with theme colors

**Solution**:
- Inspect HTML element: Should have `data-theme="GRYFFINDOR"` attribute
- Check browser DevTools: CSS variables should be defined
- Verify Tailwind classes use theme colors (e.g., `bg-primary`, `text-theme-text`)

#### 403 Forbidden Error

**Symptom**: API returns "Theme selection is only available for child users"

**Cause**: Logged in as a parent user

**Solution**: Login as a child user. Parents cannot select themes (by design).

## Additional Resources

- **API Contracts**: See `contracts/` directory for detailed API specifications
- **Data Model**: See `data-model.md` for database schema details
- **Implementation Plan**: See `plan.md` for technical architecture
- **Design Research**: See `research.md` for technology decisions and rationale

## Support

If you encounter issues:
1. Check the Troubleshooting section above
2. Review the contract tests for expected behavior
3. Inspect browser console for JavaScript errors
4. Check server logs for API errors
5. Verify database migration status with `npx prisma studio`

---

**Last Updated**: 2025-10-30
**Feature Version**: 1.0
**Compatibility**: Next.js 14, Prisma 5.x, PostgreSQL
