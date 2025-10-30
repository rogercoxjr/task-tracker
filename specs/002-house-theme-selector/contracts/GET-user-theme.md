# API Contract: GET User Theme

**Endpoint**: `GET /api/themes`
**Feature**: 002-house-theme-selector
**Date**: 2025-10-30

## Purpose

Retrieve the currently authenticated user's selected house theme preference.

## Authentication

**Required**: Yes (NextAuth session)
**Roles**: Child only (Parent users receive 403 Forbidden)

## Request

### HTTP Method
```
GET /api/themes
```

### Headers
```
Cookie: next-auth.session-token=<session_token>
```

### Query Parameters
None

### Request Body
None (GET request)

## Responses

### Success Response (200 OK)

**When**: Authenticated child user with valid session

**Response Body**:
```json
{
  "theme": "GRYFFINDOR"
}
```

**Schema**:
| Field | Type | Required | Description | Possible Values |
|-------|------|----------|-------------|-----------------|
| `theme` | string | Yes | User's selected house theme | `"GRYFFINDOR"`, `"HUFFLEPUFF"`, `"RAVENCLAW"`, `"SLYTHERIN"`, `"NONE"` |

**Examples**:

```json
// Child user with Gryffindor theme
{
  "theme": "GRYFFINDOR"
}
```

```json
// Child user with no theme selected (default)
{
  "theme": "NONE"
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

1. **Child-Only Access**: Only users with role `CHILD` can access this endpoint
2. **Self-Service**: Users can only retrieve their own theme (determined by session)
3. **Default Theme**: Users with no theme selected return `"NONE"`
4. **Session-Based**: Theme is loaded from the authenticated user's database record

## Contract Tests

All contract tests must pass before deployment:

- [ ] **Test 1**: Returns 401 when no session token provided
  ```typescript
  const response = await fetch('/api/themes');
  expect(response.status).toBe(401);
  expect(await response.json()).toEqual({ error: 'Not authenticated' });
  ```

- [ ] **Test 2**: Returns 403 when authenticated user is a Parent
  ```typescript
  const response = await fetch('/api/themes', {
    headers: { Cookie: `next-auth.session-token=${parentSessionToken}` },
  });
  expect(response.status).toBe(403);
  expect(await response.json()).toEqual({
    error: 'Theme selection is only available for child users',
  });
  ```

- [ ] **Test 3**: Returns 200 with theme "NONE" for child with no theme selected
  ```typescript
  const response = await fetch('/api/themes', {
    headers: { Cookie: `next-auth.session-token=${childSessionToken}` },
  });
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ theme: 'NONE' });
  ```

- [ ] **Test 4**: Returns 200 with correct theme for child with theme selected
  ```typescript
  // Setup: Set user theme to GRYFFINDOR in database
  await prisma.user.update({
    where: { id: childUserId },
    data: { selectedTheme: 'GRYFFINDOR' },
  });

  const response = await fetch('/api/themes', {
    headers: { Cookie: `next-auth.session-token=${childSessionToken}` },
  });
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ theme: 'GRYFFINDOR' });
  ```

- [ ] **Test 5**: Returns consistent theme across multiple requests (caching validation)
  ```typescript
  const response1 = await fetch('/api/themes', { headers: { Cookie: sessionToken } });
  const response2 = await fetch('/api/themes', { headers: { Cookie: sessionToken } });
  expect(await response1.json()).toEqual(await response2.json());
  ```

## Implementation Notes

**File**: `app/api/themes/route.ts`

```typescript
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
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
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { selectedTheme: true },
    });

    return NextResponse.json({
      theme: user?.selectedTheme || 'NONE',
    });
  } catch (error) {
    console.error('Error fetching user theme:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

## Performance Considerations

- **Query Complexity**: O(1) - single user lookup by ID (indexed primary key)
- **Response Time**: < 50ms (single database query)
- **Caching**: Session-based (theme loaded with user session, no additional caching needed)
- **Rate Limiting**: Not required (authenticated, low-frequency endpoint)

## Security Considerations

- **Authentication**: Enforced via NextAuth session validation
- **Authorization**: Role-based (child-only) enforced in route handler
- **Data Exposure**: Only returns authenticated user's own theme (no leakage)
- **Input Validation**: None required (GET endpoint, no user input)

## Dependencies

- NextAuth for session management
- Prisma for database access
- User model with `selectedTheme` field (from data-model.md)

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2025-10-30 | Initial contract definition |

---

**Status**: ✅ Ready for implementation
**Contract Tests**: 5 tests defined
**Next Steps**: Implement route handler, write contract tests
