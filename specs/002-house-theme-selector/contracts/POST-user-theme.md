# API Contract: POST User Theme

**Endpoint**: `POST /api/themes`
**Feature**: 002-house-theme-selector
**Date**: 2025-10-30

## Purpose

Update the currently authenticated user's selected house theme preference.

## Authentication

**Required**: Yes (NextAuth session)
**Roles**: Child only (Parent users receive 403 Forbidden)

## Request

### HTTP Method
```
POST /api/themes
```

### Headers
```
Content-Type: application/json
Cookie: next-auth.session-token=<session_token>
```

### Request Body

**Schema**:
```json
{
  "theme": "GRYFFINDOR"
}
```

| Field | Type | Required | Description | Possible Values |
|-------|------|----------|-------------|-----------------|
| `theme` | string | Yes | House theme to set | `"GRYFFINDOR"`, `"HUFFLEPUFF"`, `"RAVENCLAW"`, `"SLYTHERIN"`, `"NONE"` |

**Examples**:

```json
// Set theme to Gryffindor
{
  "theme": "GRYFFINDOR"
}
```

```json
// Reset theme to default
{
  "theme": "NONE"
}
```

## Responses

### Success Response (200 OK)

**When**: Theme successfully updated for authenticated child user

**Response Body**:
```json
{
  "theme": "GRYFFINDOR",
  "updated": true
}
```

**Schema**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `theme` | string | Yes | The theme that was set (confirms update) |
| `updated` | boolean | Yes | Always `true` (confirms successful update) |

**Examples**:

```json
// Theme set to Ravenclaw
{
  "theme": "RAVENCLAW",
  "updated": true
}
```

```json
// Theme reset to default
{
  "theme": "NONE",
  "updated": true
}
```

### Error Response: Bad Request (400)

**When**: Invalid theme value provided in request body

**Response Body**:
```json
{
  "error": "Invalid theme value"
}
```

**Schema**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `error` | string | Yes | Error message explaining validation failure |

**Validation Rules**:
- Theme MUST be one of: `"GRYFFINDOR"`, `"HUFFLEPUFF"`, `"RAVENCLAW"`, `"SLYTHERIN"`, `"NONE"`
- Theme MUST be a string (not null, not number, not object)
- Request body MUST be valid JSON

**Invalid Examples**:

```json
// Invalid theme name
{
  "theme": "HOGWARTS"  // ❌ Not a valid house
}
```

```json
// Missing theme field
{
  "house": "GRYFFINDOR"  // ❌ Wrong field name
}
```

```json
// Wrong data type
{
  "theme": 1  // ❌ Must be string, not number
}
```

### Error Response: Unauthorized (401)

**When**: No session token provided or session expired

**Response Body**:
```json
{
  "error": "Not authenticated"
}
```

**Schema**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `error` | string | Yes | Error message |

### Error Response: Forbidden (403)

**When**: Authenticated user is a Parent (not Child)

**Response Body**:
```json
{
  "error": "Theme selection is only available for child users"
}
```

**Schema**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `error` | string | Yes | Error message explaining why access is denied |

### Error Response: Internal Server Error (500)

**When**: Database error or unexpected server failure

**Response Body**:
```json
{
  "error": "Internal server error"
}
```

**Schema**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `error` | string | Yes | Generic error message (details logged server-side) |

## Business Rules

1. **Child-Only Access**: Only users with role `CHILD` can update themes
2. **Self-Service**: Users can only update their own theme (determined by session)
3. **Idempotent**: Setting the same theme multiple times has no side effects
4. **Immediate Effect**: Theme change takes effect immediately (no delay)
5. **Enum Validation**: Theme value must match one of the five enum values
6. **Overwrite**: New theme selection replaces previous selection (not additive)

## Contract Tests

All contract tests must pass before deployment:

- [ ] **Test 1**: Returns 401 when no session token provided
  ```typescript
  const response = await fetch('/api/themes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ theme: 'GRYFFINDOR' }),
  });
  expect(response.status).toBe(401);
  expect(await response.json()).toEqual({ error: 'Not authenticated' });
  ```

- [ ] **Test 2**: Returns 403 when authenticated user is a Parent
  ```typescript
  const response = await fetch('/api/themes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: `next-auth.session-token=${parentSessionToken}`,
    },
    body: JSON.stringify({ theme: 'GRYFFINDOR' }),
  });
  expect(response.status).toBe(403);
  expect(await response.json()).toEqual({
    error: 'Theme selection is only available for child users',
  });
  ```

- [ ] **Test 3**: Returns 400 when theme value is invalid
  ```typescript
  const response = await fetch('/api/themes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: `next-auth.session-token=${childSessionToken}`,
    },
    body: JSON.stringify({ theme: 'HOGWARTS' }),
  });
  expect(response.status).toBe(400);
  expect(await response.json()).toEqual({ error: 'Invalid theme value' });
  ```

- [ ] **Test 4**: Returns 200 and persists theme for valid child request
  ```typescript
  const response = await fetch('/api/themes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: `next-auth.session-token=${childSessionToken}`,
    },
    body: JSON.stringify({ theme: 'GRYFFINDOR' }),
  });
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ theme: 'GRYFFINDOR', updated: true });

  // Verify persistence
  const user = await prisma.user.findUnique({ where: { id: childUserId } });
  expect(user.selectedTheme).toBe('GRYFFINDOR');
  ```

- [ ] **Test 5**: Returns 200 and allows changing from one theme to another
  ```typescript
  // Setup: Set initial theme to GRYFFINDOR
  await fetch('/api/themes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: `next-auth.session-token=${childSessionToken}`,
    },
    body: JSON.stringify({ theme: 'GRYFFINDOR' }),
  });

  // Change to RAVENCLAW
  const response = await fetch('/api/themes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: `next-auth.session-token=${childSessionToken}`,
    },
    body: JSON.stringify({ theme: 'RAVENCLAW' }),
  });
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ theme: 'RAVENCLAW', updated: true });

  // Verify GRYFFINDOR was replaced (not both set)
  const user = await prisma.user.findUnique({ where: { id: childUserId } });
  expect(user.selectedTheme).toBe('RAVENCLAW');
  ```

- [ ] **Test 6**: Returns 200 and allows setting theme to NONE (reset)
  ```typescript
  const response = await fetch('/api/themes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: `next-auth.session-token=${childSessionToken}`,
    },
    body: JSON.stringify({ theme: 'NONE' }),
  });
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ theme: 'NONE', updated: true });
  ```

- [ ] **Test 7**: Is idempotent (setting same theme twice returns 200 both times)
  ```typescript
  const response1 = await fetch('/api/themes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: `next-auth.session-token=${childSessionToken}`,
    },
    body: JSON.stringify({ theme: 'SLYTHERIN' }),
  });
  expect(response1.status).toBe(200);

  const response2 = await fetch('/api/themes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: `next-auth.session-token=${childSessionToken}`,
    },
    body: JSON.stringify({ theme: 'SLYTHERIN' }),
  });
  expect(response2.status).toBe(200);
  expect(await response2.json()).toEqual({ theme: 'SLYTHERIN', updated: true });
  ```

## Implementation Notes

**File**: `app/api/themes/route.ts`

```typescript
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/db';
import { NextResponse } from 'next/server';

const VALID_THEMES = ['GRYFFINDOR', 'HUFFLEPUFF', 'RAVENCLAW', 'SLYTHERIN', 'NONE'] as const;

export async function POST(request: Request) {
  const session = await getServerSession();

  if (!session?.user) {
    return NextResponse.json(
      { error: 'Not authenticated' },
      { status: 401 }
    );
  }

  if (session.user.role !== 'CHILD') {
    return NextResponse.json(
      { error: 'Theme selection is only available for child users' },
      { status: 403 }
    );
  }

  try {
    const body = await request.json();
    const { theme } = body;

    if (!VALID_THEMES.includes(theme)) {
      return NextResponse.json(
        { error: 'Invalid theme value' },
        { status: 400 }
      );
    }

    await prisma.user.update({
      where: { id: session.user.id },
      data: { selectedTheme: theme },
    });

    return NextResponse.json({
      theme,
      updated: true,
    });
  } catch (error) {
    console.error('Error updating user theme:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

## Performance Considerations

- **Query Complexity**: O(1) - single user update by ID (indexed primary key)
- **Response Time**: < 100ms (single database write)
- **Caching**: Session update required (NextAuth re-fetches theme on next request)
- **Rate Limiting**: Consider throttling to prevent abuse (e.g., max 10 theme changes per minute)

## Security Considerations

- **Authentication**: Enforced via NextAuth session validation
- **Authorization**: Role-based (child-only) enforced in route handler
- **Input Validation**: Theme value validated against whitelist (VALID_THEMES)
- **SQL Injection**: Prevented by Prisma ORM (parameterized queries)
- **Data Integrity**: Enum constraint at database level prevents invalid values
- **CSRF Protection**: Not required (session-based auth, no cross-origin requests)

## Side Effects

1. **Database**: `User.selectedTheme` field updated
2. **Session**: NextAuth session callback will include new theme on next request
3. **UI**: Client-side theme context will update (via React Context)
4. **CSS**: `data-theme` attribute on `<html>` element will update
5. **No side effects on**:
   - User points, tasks, leaderboard
   - Other users (theme is per-user)
   - Parent user interfaces

## Dependencies

- NextAuth for session management
- Prisma for database access
- User model with `selectedTheme` field (from data-model.md)
- `HouseTheme` enum (from data-model.md)

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2025-10-30 | Initial contract definition |

---

**Status**: ✅ Ready for implementation
**Contract Tests**: 7 tests defined
**Next Steps**: Implement route handler, write contract tests
