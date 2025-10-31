# Quickstart Guide: Cox House Cup

**Feature**: Cox House Cup - Gamified Family Chore Tracking
**Date**: 2025-10-30
**Branch**: `001-cox-house-cup`

## Overview

This quickstart guide provides step-by-step instructions for setting up test data and manually testing each user story defined in the feature specification.

## Prerequisites

- Docker and Docker Compose installed
- Node.js 20+ installed locally (for Prisma CLI)
- MailHog running for email testing (included in docker-compose.yml)
- PostgreSQL database initialized with Prisma migrations

## Initial Setup

### 1. Start the Application

```bash
# From repository root
docker-compose up -d

# Verify containers are running
docker ps

# Expected output:
# - cox-house-cup_app
# - cox-house-cup_postgres
# - cox-house-cup_mailhog
```

### 2. Run Database Migrations

```bash
# Apply Prisma migrations
npx prisma migrate deploy

# Verify schema
npx prisma db push
```

### 3. Seed Test Data

```bash
# Run seed script to create test users and sample data
npx prisma db seed
```

**Seed Script Creates**:
- 2 Parent users:
  - Username: `parent1`, Password: `password123`, Email: `parent1@example.com`
  - Username: `parent2`, Password: `password123`, Email: `parent2@example.com`
- 3 Child users:
  - Username: `alice`, Password: `password123`, Email: `alice@example.com`
  - Username: `bob`, Password: `password123`, Email: `bob@example.com`
  - Username: `charlie`, Password: `password123`, Email: `charlie@example.com`
- 1 Active Sprint:
  - Name: "November House Cup"
  - Start Date: Today
  - End Date: 14 days from today
  - Prize: "50 Robux Gift Card"

### 4. Access the Application

- **Web App**: http://localhost:3000
- **MailHog UI**: http://localhost:8025 (view test emails)
- **PostgreSQL**: localhost:5432 (database inspection)

---

## User Story Testing

### User Story 1: Child Suggests and Completes Tasks (P1)

**Objective**: Test the full task lifecycle from suggestion to completion and point award.

#### Test Scenario 1.1: Child Suggests Task

1. **Sign in as Child**:
   - Navigate to http://localhost:3000
   - Username: `alice`
   - Password: `password123`

2. **Submit Task Suggestion**:
   - Click "Suggest New Task"
   - Title: `Clean garage`
   - Description: `Sweep floor and organize tools`
   - (Optional) Upload photo
   - Click "Submit Suggestion"

3. **Verify Notification Sent**:
   - Open MailHog UI: http://localhost:8025
   - Verify email sent to both `parent1@example.com` and `parent2@example.com`
   - Subject: "New Task Suggestion: Clean garage"
   - Body contains: Task details, "Approve" button, "Reject" button

4. **Expected Database State**:
   - Task record created with status: `SUGGESTED`
   - TaskLog entry: `SUGGESTED` action by `alice`
   - Notification records created for both parents

#### Test Scenario 1.2: Parent Approves Task

1. **Approve via Email**:
   - In MailHog, open the task suggestion email
   - Click "Approve" button
   - Enter point value: `50`
   - Click "Confirm Approval"

2. **Verify Approval**:
   - Redirected to confirmation page: "Task approved with 50 points"
   - Check MailHog: Alice receives "Task Approved" email
   - Task status changed to `OPEN`

3. **Expected Database State**:
   - Task status: `OPEN`
   - Task points: `50`
   - Task approvedById: Parent user ID
   - TaskLog entry: `APPROVED` action by parent
   - Notification sent to Alice

#### Test Scenario 1.3: Child Claims Task

1. **Sign in as Child** (same user: `alice`):
   - Navigate to "Available Tasks"
   - See "Clean garage" task with 50 points

2. **Claim Task**:
   - Click "Claim Task" button
   - Verify task moves to "My Tasks" section
   - Status shows: "In Progress"

3. **Expected Database State**:
   - Task status: `IN_PROGRESS`
   - Task assignedToId: Alice's user ID
   - Task claimedAt: Current timestamp
   - TaskLog entry: `CLAIMED` action by Alice

#### Test Scenario 1.4: Child Marks Task Complete

1. **Complete Task**:
   - In "My Tasks", find "Clean garage"
   - (Optional) Upload completion photo
   - Click "Mark Complete"
   - Confirmation: "Task submitted for review"

2. **Verify Notification**:
   - MailHog: Parents receive "Task Completed" email
   - Subject: "Alice completed: Clean garage"
   - Body: "Inspect the work and approve or reject"

3. **Expected Database State**:
   - Task status: `PENDING_REVIEW`
   - Task completedAt: Current timestamp
   - TaskLog entry: `COMPLETED` action by Alice
   - Notifications sent to parents

#### Test Scenario 1.5: Parent Approves Completion

1. **Approve via Email**:
   - In MailHog, open completion notification
   - Click "Approve Completion" button
   - Redirected to: "Points awarded! Alice earned 50 points."

2. **Verify Points Awarded**:
   - Sign in as Alice
   - Dashboard shows: +50 points
   - Leaderboard updated with new ranking
   - Task moved to "Completed Tasks"

3. **Expected Database State**:
   - Task status: `COMPLETED`
   - Task reviewedAt: Current timestamp
   - PointsLog entry: 50 points to Alice, reason: `TASK_COMPLETION`
   - User.currentSprintPoints increased by 50
   - User.totalHistoricalPoints increased by 50
   - TaskLog entry: `INSPECTED_APPROVED` action by parent
   - Notification sent to Alice

**Test Completion**: ✓ Full task lifecycle verified

---

### User Story 2: Parent Creates and Manages Tasks (P2)

**Objective**: Test parent-initiated task creation and assignment.

#### Test Scenario 2.1: Parent Creates Task Directly

1. **Sign in as Parent**:
   - Username: `parent1`
   - Password: `password123`

2. **Create Task**:
   - Click "Create Task"
   - Title: `Mow the lawn`
   - Description: `Front and back yard`
   - Points: `100`
   - Assignment: "Available to all children"
   - Click "Create Task"

3. **Verify Task Created**:
   - Task appears in "Open Tasks" list
   - Status: `OPEN` (skips SUGGESTED phase)
   - Points: 100

4. **Expected Database State**:
   - Task status: `OPEN`
   - Task createdById: Parent user ID
   - Task approvedById: Parent user ID (same)
   - TaskLog entry: `APPROVED` action (created directly as approved)

#### Test Scenario 2.2: Parent Assigns Task to Specific Child

1. **Create Assigned Task**:
   - Click "Create Task"
   - Title: `Clean your room`
   - Description: `Make bed, vacuum, organize desk`
   - Points: `30`
   - Assignment: Select `bob` from dropdown
   - Click "Create Task"

2. **Verify Assignment**:
   - Sign in as Bob: Task appears in "My Tasks"
   - Sign in as Alice: Task NOT visible (assigned to Bob only)
   - Sign in as Charlie: Task NOT visible

3. **Expected Database State**:
   - Task status: `IN_PROGRESS` (auto-claimed for assigned child)
   - Task assignedToId: Bob's user ID
   - TaskLog entry: `CLAIMED` action (auto-claim)

#### Test Scenario 2.3: Shared Task (Multiple Children)

1. **Create Shared Task**:
   - Click "Create Task"
   - Title: `Wash family car`
   - Description: `Soap, rinse, dry, vacuum interior`
   - Points: `150`
   - Check "Shared Task" option
   - Click "Create Task"

2. **Verify Shared Claim**:
   - Sign in as Alice: Claim task
   - Sign in as Bob: Claim same task (still available)
   - Sign in as Charlie: Claim same task
   - Each child sees task in their "My Tasks"

3. **Verify Point Split**:
   - Alice marks complete → parent approves → Alice gets 50 points (150/3)
   - Bob marks complete → parent approves → Bob gets 50 points
   - Charlie marks complete → parent approves → Charlie gets 50 points

4. **Expected Database State**:
   - Task.sharedTask: `true`
   - Multiple TaskLog entries for each child's claim
   - Each child has separate PointsLog entry with 50 points

**Test Completion**: ✓ Parent task creation verified

---

### User Story 3: Sprint-Based Competition and Leaderboard (P1)

**Objective**: Test sprint lifecycle and leaderboard updates.

#### Test Scenario 3.1: Create Sprint

1. **Sign in as Parent**:
   - Navigate to "Sprint Management"

2. **Create Sprint**:
   - Click "Create New Sprint"
   - Name: `December House Cup`
   - Start Date: Select tomorrow's date
   - End Date: 14 days from start
   - Prize Title: `100 Robux Gift Card`
   - Prize Description: `Winner gets Robux for in-game purchases`
   - Upload prize image (Robux gift card graphic)
   - Click "Create Sprint"

3. **Verify Sprint Created**:
   - Sprint appears in "Upcoming Sprints" list
   - Status: Inactive (starts tomorrow)
   - Countdown shows: "Starts in 1 day"

4. **Expected Database State**:
   - Sprint.active: `false`
   - Sprint.archived: `false`
   - Sprint.startDate: Tomorrow's date
   - Sprint.winnerId: `null`

#### Test Scenario 3.2: Sprint Activation (Cron Job)

**Note**: To test immediately, manually trigger the cron job or set start date to current time.

1. **Trigger Activation**:
   ```bash
   # Option 1: Wait for cron job (runs every hour)
   # Option 2: Manually trigger via API
   curl -X POST http://localhost:3000/api/cron/check-sprints
   ```

2. **Verify Activation**:
   - Dashboard shows: "Active Sprint: December House Cup"
   - Countdown shows: "14 days, X hours remaining"
   - Prize graphic displayed prominently

3. **Expected Database State**:
   - Previous sprint (November Cup): `active=false`, `archived=true`
   - New sprint (December Cup): `active=true`
   - All user.currentSprintPoints reset to `0`
   - Notification sent to all users: "New sprint has started!"

#### Test Scenario 3.3: Leaderboard Updates

1. **Award Points to Multiple Children**:
   - Alice completes 2 tasks: +80 points
   - Bob completes 3 tasks: +120 points
   - Charlie completes 1 task: +50 points

2. **Verify Leaderboard**:
   - Navigate to "Leaderboard" page
   - Rankings:
     1. Bob - 120 points (Gap to next: 40 points)
     2. Alice - 80 points (Gap to next: 30 points)
     3. Charlie - 50 points
   - Leaderboard updates within 2 seconds of point award

3. **Expected Database State**:
   - User.currentSprintPoints matches leaderboard display
   - PointsLog entries linked to active sprint

#### Test Scenario 3.4: Sprint Completion

**Setup**: Manually set sprint.endDate to current time to trigger completion.

1. **Trigger Completion Cron**:
   ```bash
   curl -X POST http://localhost:3000/api/cron/check-sprints
   ```

2. **Verify Winner Announcement**:
   - Dashboard banner: "Bob wins December House Cup!"
   - MailHog: All users receive winner announcement email
   - Sprint moves to "Archived Sprints"

3. **Expected Database State**:
   - Sprint.active: `false`
   - Sprint.archived: `true`
   - Sprint.winnerId: Bob's user ID
   - Notification sent to all users

**Test Completion**: ✓ Sprint lifecycle verified

---

### User Story 4: Email-Based Approval Workflow (P2)

**Objective**: Test one-click email approvals without web login.

#### Test Scenario 4.1: Email Approval with Token

1. **Generate Task Suggestion** (as child Alice):
   - Submit task: "Organize pantry"

2. **Receive Email Notification**:
   - MailHog: Parent receives email
   - Click "Approve" button
   - **Verify**: URL contains `?token=eyJhbGc...`

3. **Token Validation**:
   - Backend validates JWT signature
   - Checks expiration (7 days)
   - Checks notificationId for idempotency

4. **Approve Without Login**:
   - Enter point value: `40`
   - Click "Confirm"
   - Redirected to confirmation page (no login required)

5. **Expected Database State**:
   - Task status: `OPEN`
   - Notification.actionToken validated and used
   - Subsequent clicks on same link return "Already processed"

#### Test Scenario 4.2: Reject via Email

1. **Receive Completion Notification**:
   - Child marks task complete
   - Parent receives email

2. **Reject Completion**:
   - Click "Reject" button
   - Redirected to: "Task returned to In Progress"
   - Alice receives rejection notification

3. **Expected Database State**:
   - Task status: `IN_PROGRESS` (not COMPLETED)
   - TaskLog entry: `INSPECTED_REJECTED`
   - No points awarded

#### Test Scenario 4.3: Expired Token Handling

1. **Manually Expire Token**:
   ```bash
   # Update notification record in database
   UPDATE "Notification" SET "expiresAt" = NOW() - INTERVAL '1 day' WHERE id = '<notification-id>';
   ```

2. **Click Email Link**:
   - Token validation fails
   - Error page: "This link has expired"
   - Prompt to log in manually

3. **Expected Response**:
   - HTTP 400 Bad Request
   - Error message displayed

#### Test Scenario 4.4: Duplicate Click (Idempotency)

1. **Approve Task via Email**:
   - Click "Approve" button
   - Task approved successfully

2. **Click Same Link Again**:
   - Backend checks notificationId
   - Detects task already processed
   - Returns: "This task was already approved"
   - No duplicate actions or errors

**Test Completion**: ✓ Email approval workflow verified

---

### User Story 5: User Authentication and Role Management (P1)

**Objective**: Test authentication and role-based access control.

#### Test Scenario 5.1: User Login

1. **Valid Credentials**:
   - Navigate to http://localhost:3000
   - Username: `alice`
   - Password: `password123`
   - Click "Sign In"
   - **Verify**: Redirected to child dashboard

2. **Invalid Credentials**:
   - Username: `alice`
   - Password: `wrongpassword`
   - Click "Sign In"
   - **Verify**: Error message: "Invalid username or password"

3. **Expected Behavior**:
   - Session cookie set: `next-auth.session-token`
   - JWT contains: `{ userId, role: 'CHILD', ... }`

#### Test Scenario 5.2: Role-Based Access Control (Child)

1. **Sign in as Child** (`alice`):
   - Can access: Dashboard, Available Tasks, My Tasks, Leaderboard
   - **Cannot access**: Sprint Management, User Management, Point Adjustments

2. **Attempt Parent-Only Action**:
   - Manually navigate to: http://localhost:3000/admin/sprints
   - **Verify**: 403 Forbidden error
   - Message: "You do not have permission to access this page"

3. **API Endpoint Test**:
   ```bash
   # Child tries to create sprint
   curl -X POST http://localhost:3000/api/sprints \
     -H "Cookie: next-auth.session-token=<alice-session>" \
     -d '{"name":"Unauthorized Sprint"}'

   # Expected: HTTP 403 Forbidden
   ```

#### Test Scenario 5.3: Role-Based Access Control (Parent)

1. **Sign in as Parent** (`parent1`):
   - Can access: All child features + Admin features
   - Dashboard shows: All children's tasks, point adjustments, sprint management

2. **Parent Actions**:
   - Create sprint: ✓ Allowed
   - Approve tasks: ✓ Allowed
   - Adjust points manually: ✓ Allowed
   - View all audit logs: ✓ Allowed

#### Test Scenario 5.4: Remember Me Session

1. **Sign in with Remember Me**:
   - Username: `bob`
   - Password: `password123`
   - Check "Remember Me" checkbox
   - Click "Sign In"

2. **Verify Extended Session**:
   - Close browser
   - Reopen browser
   - Navigate to http://localhost:3000
   - **Verify**: Still logged in as Bob

3. **Expected Behavior**:
   - Session maxAge: 30 days (default: 7 days)
   - Cookie persists across browser restarts

#### Test Scenario 5.5: Sign Out

1. **Sign Out**:
   - Click "Sign Out" button
   - Verify: Redirected to sign in page

2. **Verify Session Cleared**:
   - Attempt to access dashboard
   - **Verify**: Redirected to sign in page
   - Session cookie cleared

**Test Completion**: ✓ Authentication and RBAC verified

---

### User Story 6: Point History and Audit Logging (P3)

**Objective**: Test audit trail and transparency features.

#### Test Scenario 6.1: View Task Audit Log

1. **Sign in as Parent**:
   - Navigate to "All Tasks"
   - Click on completed task: "Clean garage"

2. **View Audit Log**:
   - Click "View History" button
   - **Verify Log Entries**:
     - `[Timestamp] Alice suggested task "Clean garage"`
     - `[Timestamp] Parent1 approved task with 50 points`
     - `[Timestamp] Alice claimed task`
     - `[Timestamp] Alice marked task complete`
     - `[Timestamp] Parent1 approved completion`

3. **Expected Database State**:
   - TaskLog entries for each action
   - Chronological order (oldest first)
   - Actor username displayed

#### Test Scenario 6.2: View Points History

1. **Sign in as Child** (`alice`):
   - Navigate to "My Points"
   - Click "View History"

2. **Verify Points Log**:
   - List shows all point transactions:
     - `+50 points - Clean garage (completed 2025-10-29)`
     - `+30 points - Take out trash (completed 2025-10-28)`
     - `+10 points - Manual bonus from Parent1`
   - Total: 90 points

3. **Expected Database State**:
   - PointsLog entries for all transactions
   - Includes task references and timestamps

#### Test Scenario 6.3: Parent Views All Audit Logs

1. **Sign in as Parent**:
   - Navigate to "Audit Logs"
   - Filter by child: Select `bob`

2. **Verify Filtered Logs**:
   - Shows only Bob's actions and points
   - Can filter by date range
   - Can export to CSV (future enhancement)

3. **Verify Completeness**:
   - All actions logged (no gaps)
   - Timestamps accurate
   - Notes field populated where applicable

**Test Completion**: ✓ Audit logging verified

---

## Edge Case Testing

### Edge Case 1: Rejected Task Completion

1. **Setup**: Child marks task complete
2. **Action**: Parent rejects completion
3. **Verify**:
   - Task status: `IN_PROGRESS` (not COMPLETED)
   - No points awarded
   - Child can resubmit completion

### Edge Case 2: Concurrent Task Claims

1. **Setup**: Two children attempt to claim same task simultaneously
2. **Action**: Both click "Claim" within 100ms
3. **Verify**:
   - First claim wins (Prisma transaction ensures atomicity)
   - Second child sees: "Task already claimed by Alice"

### Edge Case 3: Sprint with No Participants

1. **Setup**: Create sprint but no children complete tasks
2. **Action**: Sprint end date reached
3. **Verify**:
   - Winner announcement: "No participants this sprint"
   - Sprint archived normally
   - No winner declared (winnerId = null)

### Edge Case 4: Manual Point Adjustment

1. **Sign in as Parent**:
   - Navigate to "Point Adjustments"
   - Select child: `charlie`
   - Adjustment: `-20 points`
   - Reason: `PENALTY`
   - Notes: "Broke household rule"

2. **Verify**:
   - Charlie's points decreased by 20
   - Audit log shows adjustment
   - Charlie receives notification

---

## Performance Testing

### Test Load Handling

```bash
# Simulate 10 concurrent users
ab -n 100 -c 10 http://localhost:3000/api/leaderboard

# Expected: <2s response time, 0 errors
```

### Test Database Query Performance

```sql
-- Leaderboard query (should be <100ms)
SELECT u.id, u.username, SUM(p.points) as total
FROM "User" u
LEFT JOIN "PointsLog" p ON p."userId" = u.id AND p."sprintId" = '<active-sprint-id>'
WHERE u.role = 'CHILD'
GROUP BY u.id, u.username
ORDER BY total DESC;
```

---

## Troubleshooting

### Email Not Sending

**Issue**: No emails in MailHog inbox
**Solution**:
1. Verify MailHog is running: `docker ps | grep mailhog`
2. Check SMTP configuration: `.env` file should have `SMTP_HOST=mailhog`, `SMTP_PORT=1025`
3. Check application logs: `docker logs cox-house-cup_app`

### Database Connection Failed

**Issue**: Application cannot connect to PostgreSQL
**Solution**:
1. Verify PostgreSQL is running: `docker ps | grep postgres`
2. Check DATABASE_URL in `.env`: `postgresql://user:pass@postgres:5432/housecup`
3. Test connection: `npx prisma db push`

### Session Not Persisting

**Issue**: User logged out after page refresh
**Solution**:
1. Verify NEXTAUTH_SECRET is set in `.env`
2. Check browser cookies: `next-auth.session-token` should be present
3. Verify secure cookie settings in NextAuth config

### Leaderboard Not Updating

**Issue**: Points awarded but leaderboard unchanged
**Solution**:
1. Check PointsLog entries: `SELECT * FROM "PointsLog" WHERE "userId" = '<user-id>'`
2. Verify sprintId is set correctly
3. Clear application cache: Restart Docker container

---

## Cleanup

### Reset Database

```bash
# Drop and recreate database
npx prisma migrate reset

# Re-seed with test data
npx prisma db seed
```

### Stop Containers

```bash
docker-compose down

# Remove volumes (destructive - deletes all data)
docker-compose down -v
```

---

## Next Steps

After completing this quickstart:
1. Review test coverage gaps
2. Add automated E2E tests using Playwright
3. Set up CI/CD pipeline for automated testing
4. Deploy to Unraid production environment

---

**Status**: Quickstart complete and ready for manual testing
