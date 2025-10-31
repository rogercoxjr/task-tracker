# Data Model: Cox House Cup

**Feature**: Cox House Cup - Gamified Family Chore Tracking
**Date**: 2025-10-30
**Branch**: `001-cox-house-cup`

## Entity Definitions

### User

Represents a family member with authentication credentials and role-based permissions.

**Fields**:
- `id` (UUID, primary key) - Unique identifier
- `username` (String, unique, required) - Login username (max 50 chars)
- `email` (String, unique, required) - Email address for notifications
- `passwordHash` (String, required) - bcrypt hashed password
- `role` (Enum: PARENT | CHILD, required) - User role for access control
- `totalHistoricalPoints` (Integer, default: 0) - All-time points earned
- `currentSprintPoints` (Integer, default: 0) - Points earned in active sprint
- `createdAt` (DateTime, required) - Account creation timestamp
- `updatedAt` (DateTime, required) - Last modification timestamp

**Validation Rules**:
- `username`: 3-50 characters, alphanumeric + underscore only
- `email`: Valid email format per RFC 5322
- `passwordHash`: bcrypt hash (60 chars)
- `totalHistoricalPoints`: Non-negative integer
- `currentSprintPoints`: Non-negative integer, resets on sprint start

**Relationships**:
- One-to-many with Task (as creator)
- One-to-many with Task (as assignee)
- One-to-many with TaskLog (as actor)
- One-to-many with PointsLog (as recipient)
- One-to-many with Sprint (as winner)
- One-to-many with Notification (as recipient)

**State Transitions**: None (role is immutable after creation)

---

### Task

Represents a unit of household work with approval workflow and point value.

**Fields**:
- `id` (UUID, primary key) - Unique identifier
- `title` (String, required) - Task name (max 100 chars)
- `description` (String, optional) - Detailed instructions (max 500 chars)
- `photoUrl` (String, optional) - Path to uploaded photo evidence
- `status` (Enum, required) - Current workflow state
- `points` (Integer, required) - Point value assigned upon approval
- `sharedTask` (Boolean, default: false) - Whether multiple children can claim
- `createdById` (UUID, foreign key → User, required) - Original creator
- `approvedById` (UUID, foreign key → User, optional) - Parent who approved
- `assignedToId` (UUID, foreign key → User, optional) - Child who claimed task
- `sprintId` (UUID, foreign key → Sprint, optional) - Associated sprint
- `createdAt` (DateTime, required) - Task creation timestamp
- `approvedAt` (DateTime, optional) - Approval timestamp
- `claimedAt` (DateTime, optional) - When child claimed the task
- `completedAt` (DateTime, optional) - When child marked complete
- `reviewedAt` (DateTime, optional) - When parent inspected completion
- `deletedAt` (DateTime, optional) - Soft delete timestamp

**Status Enum Values**:
- `SUGGESTED` - Child proposed task, awaiting parent approval
- `OPEN` - Parent approved, available for claiming
- `IN_PROGRESS` - Child claimed and working on task
- `PENDING_REVIEW` - Child marked complete, awaiting parent inspection
- `COMPLETED` - Parent approved completion, points awarded
- `REJECTED` - Parent rejected suggestion or completion

**Validation Rules**:
- `title`: 1-100 characters, non-empty
- `description`: 0-500 characters
- `photoUrl`: Valid URL or file path if present
- `points`: Non-negative integer, typically 10-500
- `status`: Must follow valid state transitions (see below)

**Relationships**:
- Many-to-one with User (createdBy)
- Many-to-one with User (approvedBy)
- Many-to-one with User (assignedTo)
- Many-to-one with Sprint (optional)
- One-to-many with TaskLog
- One-to-many with PointsLog

**State Transitions**:
```
SUGGESTED → OPEN (parent approval)
SUGGESTED → REJECTED (parent rejection)
OPEN → IN_PROGRESS (child claims)
IN_PROGRESS → PENDING_REVIEW (child marks complete)
PENDING_REVIEW → COMPLETED (parent approves)
PENDING_REVIEW → IN_PROGRESS (parent rejects, child can retry)
IN_PROGRESS → OPEN (child un-claims task)
```

**Business Rules**:
- Only children can create SUGGESTED tasks
- Only parents can approve/reject tasks
- Only the assigned child can mark task complete
- Points are awarded only on COMPLETED status
- Shared tasks can have multiple TaskAssignment records (future enhancement)

---

### Sprint

Represents a competition period with start/end dates and prize information.

**Fields**:
- `id` (UUID, primary key) - Unique identifier
- `name` (String, required) - Sprint display name (max 100 chars)
- `startDate` (DateTime, required) - Competition start timestamp
- `endDate` (DateTime, required) - Competition end timestamp
- `prizeTitle` (String, required) - Prize name (max 100 chars)
- `prizeDescription` (String, optional) - Prize details (max 500 chars)
- `prizeImageUrl` (String, optional) - Path to prize graphic
- `active` (Boolean, default: false) - Whether sprint is currently running
- `archived` (Boolean, default: false) - Whether sprint is completed
- `winnerId` (UUID, foreign key → User, optional) - Declared winner
- `createdAt` (DateTime, required) - Sprint creation timestamp
- `createdById` (UUID, foreign key → User, required) - Parent who created sprint

**Validation Rules**:
- `name`: 1-100 characters
- `startDate`: Must be before endDate
- `endDate`: Must be after startDate, max 90 days from start
- `prizeTitle`: 1-100 characters
- `prizeDescription`: 0-500 characters
- Only one active sprint allowed at a time (database constraint)

**Relationships**:
- Many-to-one with User (winner)
- Many-to-one with User (createdBy)
- One-to-many with Task (tasks created during sprint)
- One-to-many with PointsLog (points earned during sprint)

**State Transitions**:
```
Created (active=false) → Active (active=true, cron job on startDate)
Active (active=true) → Archived (active=false, archived=true, cron job on endDate)
```

**Business Rules**:
- Only parents can create sprints
- Only one sprint can be active at a time
- Winner is automatically determined by highest points on endDate
- Child points reset to 0 when new sprint starts
- Historical sprint data preserved for reference

---

### TaskLog

Audit trail for all task-related actions to ensure transparency and accountability.

**Fields**:
- `id` (UUID, primary key) - Unique identifier
- `taskId` (UUID, foreign key → Task, required) - Associated task
- `userId` (UUID, foreign key → User, required) - Actor who performed action
- `action` (Enum, required) - Type of action performed
- `notes` (String, optional) - Additional context (max 500 chars)
- `timestamp` (DateTime, required) - When action occurred

**Action Enum Values**:
- `SUGGESTED` - Child created task suggestion
- `APPROVED` - Parent approved task
- `REJECTED` - Parent rejected task
- `CLAIMED` - Child claimed open task
- `UNCLAIMED` - Child released claimed task
- `COMPLETED` - Child marked task complete
- `INSPECTED_APPROVED` - Parent approved completion
- `INSPECTED_REJECTED` - Parent rejected completion
- `POINTS_ADJUSTED` - Parent manually adjusted points

**Validation Rules**:
- `action`: Must be valid enum value
- `notes`: 0-500 characters
- `timestamp`: Cannot be in the future

**Relationships**:
- Many-to-one with Task
- Many-to-one with User (actor)

**Business Rules**:
- Every task state change must create a TaskLog entry
- Logs are immutable once created (no updates or deletes)
- Parents can view all logs, children can view logs for their own tasks

---

### PointsLog

Transaction record for all point awards, deductions, and adjustments.

**Fields**:
- `id` (UUID, primary key) - Unique identifier
- `userId` (UUID, foreign key → User, required) - Child receiving points
- `taskId` (UUID, foreign key → Task, optional) - Associated task if applicable
- `sprintId` (UUID, foreign key → Sprint, optional) - Associated sprint
- `points` (Integer, required) - Points awarded (positive) or deducted (negative)
- `reason` (Enum, required) - Why points were awarded/deducted
- `notes` (String, optional) - Additional context (max 500 chars)
- `timestamp` (DateTime, required) - When points were awarded
- `awardedById` (UUID, foreign key → User, required) - Parent who awarded points

**Reason Enum Values**:
- `TASK_COMPLETION` - Points for completing task
- `MANUAL_ADJUSTMENT` - Parent correction or bonus
- `SPRINT_BONUS` - Winner bonus or participation reward
- `PENALTY` - Point deduction for rule violation

**Validation Rules**:
- `points`: Non-zero integer (positive for awards, negative for deductions)
- `reason`: Must be valid enum value
- `notes`: 0-500 characters
- `timestamp`: Cannot be in the future

**Relationships**:
- Many-to-one with User (recipient)
- Many-to-one with Task (optional)
- Many-to-one with Sprint (optional)
- Many-to-one with User (awardedBy)

**Business Rules**:
- Every point award/deduction must have a PointsLog entry
- Logs are immutable once created
- Leaderboard is calculated by summing PointsLog entries for active sprint
- Total historical points is sum of all PointsLog entries ever

---

### Notification

Email notification record with action tokens for approval workflows.

**Fields**:
- `id` (UUID, primary key) - Unique identifier
- `recipientId` (UUID, foreign key → User, required) - User to receive email
- `type` (Enum, required) - Notification category
- `subject` (String, required) - Email subject line (max 200 chars)
- `body` (Text, required) - Email message content (HTML)
- `actionToken` (String, optional) - Signed JWT for one-click actions
- `actionType` (Enum, optional) - Type of action the token enables
- `actionData` (JSON, optional) - Context data for action (e.g., taskId, points)
- `sentAt` (DateTime, required) - When email was sent
- `readAt` (DateTime, optional) - When recipient opened email (future enhancement)
- `expiresAt` (DateTime, optional) - Token expiration timestamp

**Type Enum Values**:
- `TASK_SUGGESTED` - Child suggested new task
- `TASK_APPROVED` - Parent approved task suggestion
- `TASK_REJECTED` - Parent rejected task suggestion
- `TASK_COMPLETED` - Child marked task complete
- `COMPLETION_APPROVED` - Parent approved completion
- `COMPLETION_REJECTED` - Parent rejected completion
- `SPRINT_STARTED` - New sprint has begun
- `SPRINT_ENDING_SOON` - Sprint ends in 24 hours
- `SPRINT_WINNER` - Sprint winner announcement

**ActionType Enum Values**:
- `APPROVE_TASK` - Approve task suggestion
- `REJECT_TASK` - Reject task suggestion
- `APPROVE_COMPLETION` - Approve completed task
- `REJECT_COMPLETION` - Reject completed task

**Validation Rules**:
- `subject`: 1-200 characters
- `body`: Non-empty HTML or plain text
- `actionToken`: JWT format if present
- `actionType`: Required if actionToken present
- `expiresAt`: Must be in future when token created (7-14 days typical)

**Relationships**:
- Many-to-one with User (recipient)

**Business Rules**:
- Action tokens are signed JWTs with HMAC-SHA256
- Token payload includes: `{ notificationId, userId, action, taskId, exp }`
- Expired tokens return error when clicked
- Used tokens are idempotent (clicking twice has no effect)
- Email delivery via SendGrid (production) or MailHog (development)

---

## Database Indexes

### Performance Optimization

**User**:
- Index on `email` (unique, for login lookup)
- Index on `username` (unique, for login lookup)

**Task**:
- Index on `status` (frequent filtering by status)
- Index on `assignedToId` (find tasks for specific child)
- Index on `createdById` (find tasks created by user)
- Index on `sprintId` (find tasks in sprint)
- Composite index on `status, sprintId` (leaderboard queries)

**Sprint**:
- Index on `active` (find active sprint, unique constraint)
- Index on `startDate` (cron job queries)
- Index on `endDate` (cron job queries)

**PointsLog**:
- Index on `userId, sprintId` (leaderboard aggregation)
- Index on `timestamp` (chronological sorting)

**TaskLog**:
- Index on `taskId, timestamp` (audit trail queries)
- Index on `userId` (user action history)

**Notification**:
- Index on `recipientId, sentAt` (user notification history)
- Index on `actionToken` (token validation lookup)

---

## Data Integrity Constraints

### Foreign Key Constraints
- All foreign key references enforce `ON DELETE CASCADE` or `ON DELETE SET NULL` as appropriate
- Task.createdById → User (CASCADE: if user deleted, cascade to tasks)
- Task.assignedToId → User (SET NULL: if user deleted, unassign task)
- PointsLog.userId → User (CASCADE: if user deleted, remove points)
- Sprint.winnerId → User (SET NULL: preserve sprint even if winner deleted)

### Unique Constraints
- User.email (unique)
- User.username (unique)
- Sprint.active (unique where active=true) - only one active sprint

### Check Constraints
- Task.points >= 0
- User.totalHistoricalPoints >= 0
- User.currentSprintPoints >= 0
- Sprint.endDate > Sprint.startDate
- Sprint duration <= 90 days

---

## Prisma Schema Example

```prisma
model User {
  id                    String   @id @default(uuid())
  username              String   @unique
  email                 String   @unique
  passwordHash          String
  role                  UserRole
  totalHistoricalPoints Int      @default(0)
  currentSprintPoints   Int      @default(0)
  createdAt             DateTime @default(now())
  updatedAt             DateTime @updatedAt

  tasksCreated     Task[]        @relation("TaskCreator")
  tasksAssigned    Task[]        @relation("TaskAssignee")
  tasksApproved    Task[]        @relation("TaskApprover")
  taskLogs         TaskLog[]
  pointsReceived   PointsLog[]   @relation("PointsRecipient")
  pointsAwarded    PointsLog[]   @relation("PointsAwarded")
  sprintsWon       Sprint[]      @relation("SprintWinner")
  sprintsCreated   Sprint[]      @relation("SprintCreator")
  notifications    Notification[]
}

model Task {
  id            String      @id @default(uuid())
  title         String
  description   String?
  photoUrl      String?
  status        TaskStatus
  points        Int         @default(0)
  sharedTask    Boolean     @default(false)
  createdById   String
  approvedById  String?
  assignedToId  String?
  sprintId      String?
  createdAt     DateTime    @default(now())
  approvedAt    DateTime?
  claimedAt     DateTime?
  completedAt   DateTime?
  reviewedAt    DateTime?
  deletedAt     DateTime?

  createdBy   User        @relation("TaskCreator", fields: [createdById], references: [id], onDelete: Cascade)
  approvedBy  User?       @relation("TaskApprover", fields: [approvedById], references: [id], onDelete: SetNull)
  assignedTo  User?       @relation("TaskAssignee", fields: [assignedToId], references: [id], onDelete: SetNull)
  sprint      Sprint?     @relation(fields: [sprintId], references: [id], onDelete: SetNull)
  logs        TaskLog[]
  points      PointsLog[]

  @@index([status])
  @@index([assignedToId])
  @@index([sprintId])
  @@index([status, sprintId])
}

model Sprint {
  id               String    @id @default(uuid())
  name             String
  startDate        DateTime
  endDate          DateTime
  prizeTitle       String
  prizeDescription String?
  prizeImageUrl    String?
  active           Boolean   @default(false)
  archived         Boolean   @default(false)
  winnerId         String?
  createdById      String
  createdAt        DateTime  @default(now())

  winner      User?       @relation("SprintWinner", fields: [winnerId], references: [id], onDelete: SetNull)
  createdBy   User        @relation("SprintCreator", fields: [createdById], references: [id], onDelete: Cascade)
  tasks       Task[]
  points      PointsLog[]

  @@unique([active], where: { active: true })
  @@index([startDate])
  @@index([endDate])
}

model TaskLog {
  id        String     @id @default(uuid())
  taskId    String
  userId    String
  action    ActionType
  notes     String?
  timestamp DateTime   @default(now())

  task Task @relation(fields: [taskId], references: [id], onDelete: Cascade)
  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([taskId, timestamp])
  @@index([userId])
}

model PointsLog {
  id          String       @id @default(uuid())
  userId      String
  taskId      String?
  sprintId    String?
  points      Int
  reason      PointsReason
  notes       String?
  timestamp   DateTime     @default(now())
  awardedById String

  user      User    @relation("PointsRecipient", fields: [userId], references: [id], onDelete: Cascade)
  task      Task?   @relation(fields: [taskId], references: [id], onDelete: SetNull)
  sprint    Sprint? @relation(fields: [sprintId], references: [id], onDelete: SetNull)
  awardedBy User    @relation("PointsAwarded", fields: [awardedById], references: [id], onDelete: Cascade)

  @@index([userId, sprintId])
  @@index([timestamp])
}

model Notification {
  id          String            @id @default(uuid())
  recipientId String
  type        NotificationType
  subject     String
  body        String
  actionToken String?
  actionType  ActionTokenType?
  actionData  Json?
  sentAt      DateTime          @default(now())
  readAt      DateTime?
  expiresAt   DateTime?

  recipient User @relation(fields: [recipientId], references: [id], onDelete: Cascade)

  @@index([recipientId, sentAt])
  @@index([actionToken])
}

enum UserRole {
  PARENT
  CHILD
}

enum TaskStatus {
  SUGGESTED
  OPEN
  IN_PROGRESS
  PENDING_REVIEW
  COMPLETED
  REJECTED
}

enum ActionType {
  SUGGESTED
  APPROVED
  REJECTED
  CLAIMED
  UNCLAIMED
  COMPLETED
  INSPECTED_APPROVED
  INSPECTED_REJECTED
  POINTS_ADJUSTED
}

enum PointsReason {
  TASK_COMPLETION
  MANUAL_ADJUSTMENT
  SPRINT_BONUS
  PENALTY
}

enum NotificationType {
  TASK_SUGGESTED
  TASK_APPROVED
  TASK_REJECTED
  TASK_COMPLETED
  COMPLETION_APPROVED
  COMPLETION_REJECTED
  SPRINT_STARTED
  SPRINT_ENDING_SOON
  SPRINT_WINNER
}

enum ActionTokenType {
  APPROVE_TASK
  REJECT_TASK
  APPROVE_COMPLETION
  REJECT_COMPLETION
}
```

---

## Migration Strategy

### Initial Schema Creation
1. Run `prisma migrate dev --name init` to create initial schema
2. Seed development database with test users (2 parents, 3 children)
3. Seed sample tasks and sprint for manual testing

### Future Migrations
- Use `prisma migrate dev` for development changes
- Test migrations on staging database before production
- Backup production database before running `prisma migrate deploy`
- Document breaking changes in migration notes

---

**Status**: Data model complete and ready for Prisma schema implementation
