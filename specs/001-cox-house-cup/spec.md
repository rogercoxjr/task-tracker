# Feature Specification: Cox House Cup

**Feature Branch**: `001-cox-house-cup`
**Created**: 2025-10-29
**Status**: Draft
**Input**: User description: "Cox House Cup - gamified family chore tracking system with task management, approval workflows, sprint-based competitions, and prize rewards"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Child Suggests and Completes Tasks (Priority: P1)

A child suggests a new household task, a parent approves it with a point value, the child claims and completes it, and upon parent inspection, earns points toward the leaderboard.

**Why this priority**: This is the core value loop of the entire system - children proposing work, getting it approved, completing it, and earning rewards. Without this, there is no gamification or engagement.

**Independent Test**: Can be fully tested by having a child user submit a task suggestion, parent approving it via email, child marking it complete, and parent approving completion. Delivers immediate value of task tracking and point earning.

**Acceptance Scenarios**:

1. **Given** a child is logged in, **When** they submit a task suggestion with title "Clean garage" and description "Sweep and organize tools", **Then** the system creates a pending task and sends an email notification to all parents
2. **Given** a parent receives the task suggestion email, **When** they click "Approve" and assign 50 points, **Then** the task status changes to "Open" and becomes claimable by children
3. **Given** an approved task is available, **When** a child claims it, **Then** the task status changes to "In Progress" and is assigned to that child
4. **Given** a child has an in-progress task, **When** they mark it as complete, **Then** the system sends a completion notification to parents and changes status to "Pending Review"
5. **Given** a parent receives a completion notification, **When** they inspect the work in person and approve it, **Then** points are awarded to the child and the leaderboard updates

---

### User Story 2 - Parent Creates and Manages Tasks (Priority: P2)

A parent directly creates tasks in the system, assigns point values, and makes them available for children to claim without the suggestion workflow.

**Why this priority**: Allows parents to proactively assign work without waiting for child suggestions. Important for ongoing household management but not critical for initial MVP since P1 covers the suggestion flow.

**Independent Test**: Can be tested by having a parent create a task directly, assign points, and make it available for claiming. Delivers value of parent-directed task management.

**Acceptance Scenarios**:

1. **Given** a parent is logged in, **When** they create a new task with title "Mow the lawn", assign 100 points, and mark it as "Open", **Then** the task appears in the available tasks list for all children
2. **Given** a parent creates a task, **When** they assign it to a specific child, **Then** only that child can see and claim the task
3. **Given** a task is created, **When** the parent enables "shared task" mode, **Then** multiple children can claim it and points are split equally among completers

---

### User Story 3 - Sprint-Based Competition and Leaderboard (Priority: P1)

The system tracks points earned during a defined sprint period, displays real-time leaderboard standings, and announces winners when the sprint ends.

**Why this priority**: The competitive element is core to engagement and motivation. Without sprints and leaderboards, the system loses its gamification appeal and becomes just a task tracker.

**Independent Test**: Can be tested by creating a sprint with start/end dates and prize, having children earn points through completed tasks, viewing the leaderboard update in real-time, and displaying the winner at sprint end.

**Acceptance Scenarios**:

1. **Given** a parent creates a sprint with name "October House Cup", start date today, end date in 2 weeks, and prize "50 Robux Gift Card", **Then** the sprint becomes active and displays on the dashboard with countdown
2. **Given** an active sprint exists, **When** children complete tasks and earn points, **Then** the leaderboard updates immediately showing current rankings
3. **Given** a sprint end date is reached, **When** the system processes sprint completion, **Then** the winner is announced, prize is logged, and historical archive is created
4. **Given** a child views the dashboard during an active sprint, **When** they check their progress, **Then** they see their current points, ranking, days remaining, and the prize graphic

---

### User Story 4 - Email-Based Approval Workflow (Priority: P2)

Parents receive email notifications with embedded approve/reject buttons that update task status without requiring login to the web app.

**Why this priority**: Significantly improves parent experience by enabling quick approvals from email, but the system can function with web-based approvals in P1 for MVP.

**Independent Test**: Can be tested by triggering a task suggestion, verifying parent receives email with action buttons, clicking approve/reject, and confirming the task status updates correctly.

**Acceptance Scenarios**:

1. **Given** a child suggests a new task, **When** the system sends the notification email, **Then** the email contains one-click "Approve" and "Reject" buttons with signed security tokens
2. **Given** a parent receives the approval email, **When** they click "Approve" and enter point value (50), **Then** the task is approved without requiring login and the child receives a confirmation notification
3. **Given** a parent clicks "Reject", **When** the action processes, **Then** the task status changes to "Rejected", the child is notified, and the task is archived
4. **Given** a task completion notification is sent, **When** the parent clicks "Approve Completion", **Then** points are awarded and the system updates without requiring login

---

### User Story 5 - User Authentication and Role Management (Priority: P1)

Users log in with username/password, and the system enforces role-based access control (Parent vs Child roles with different capabilities).

**Why this priority**: Essential security and access control foundation. Without proper authentication and role separation, the system cannot enforce approval workflows or prevent unauthorized actions.

**Independent Test**: Can be tested by creating parent and child accounts, verifying each role can only access their permitted features (e.g., children cannot approve tasks, parents can access admin functions).

**Acceptance Scenarios**:

1. **Given** a user visits the application, **When** they enter valid username and password, **Then** they are authenticated and redirected to their role-appropriate dashboard
2. **Given** a child user is logged in, **When** they attempt to access parent-only features (task approval, sprint management), **Then** they are denied access with appropriate error message
3. **Given** a parent user is logged in, **When** they access the system, **Then** they can view all tasks, approve/reject suggestions, inspect completions, and manage sprints
4. **Given** a user selects "Remember Me", **When** they close and reopen the browser, **Then** their session persists and they remain logged in

---

### User Story 6 - Point History and Audit Logging (Priority: P3)

The system maintains a complete audit trail of all task actions (creation, approval, completion, point awards) visible to parents for transparency and dispute resolution.

**Why this priority**: Important for accountability and trust, but not critical for initial MVP. Can be added after core workflows are stable.

**Independent Test**: Can be tested by performing various task actions and verifying all events are logged with timestamps, actors, and actions. Parents can view complete history.

**Acceptance Scenarios**:

1. **Given** any task-related action occurs (suggestion, approval, completion, rejection), **When** the action completes, **Then** a log entry is created with timestamp, user, action type, and task details
2. **Given** a parent views the audit log, **When** they filter by child or task, **Then** they see a chronological history of all relevant actions
3. **Given** a child disputes their point total, **When** the parent reviews the points log, **Then** they can see every point award/deduction with associated task and timestamp

---

### Edge Cases

- What happens when a child marks a task complete but the parent rejects it during inspection? (Task returns to "In Progress", child can resubmit, no points awarded)
- How does the system handle concurrent task claims by multiple children? (First claim wins, others see "Already claimed" message)
- What happens if a sprint end date passes but no tasks were completed? (Winner announcement shows "No participants", sprint archived normally)
- How are shared tasks handled if one child completes their portion but another hasn't started? (Each child tracks their own completion status, points awarded individually upon parent approval for each child)
- What happens when a parent approval email link expires or is clicked multiple times? (Signed token includes expiration timestamp; expired links show error; duplicate clicks are idempotent - second click shows "Already processed")
- How does the system handle task suggestions during an inactive sprint period? (Tasks can be suggested and approved but points accumulate toward next sprint; leaderboard shows "No active sprint")
- What happens if a parent manually adjusts points after initial award? (Audit log captures adjustment with reason; leaderboard updates immediately; child receives notification of adjustment)

## Requirements *(mandatory)*

### Functional Requirements

#### Authentication & Access Control
- **FR-001**: System MUST authenticate users with username and password credentials
- **FR-002**: System MUST support two user roles: Parent and Child, with distinct permissions
- **FR-003**: System MUST enforce role-based access control preventing children from accessing parent-only features (approval, sprint management, point adjustment)
- **FR-004**: System MUST provide optional "Remember Me" session persistence

#### Task Management
- **FR-005**: System MUST allow children to suggest tasks with title, description, and optional photo attachment
- **FR-006**: System MUST allow parents to create tasks directly with title, description, and initial point value
- **FR-007**: System MUST support task status workflow: Suggested → Open → In Progress → Pending Review → Completed → Rejected
- **FR-008**: System MUST allow children to claim open tasks, changing status to "In Progress" and assigning to that child
- **FR-009**: System MUST allow children to mark in-progress tasks as complete, changing status to "Pending Review"
- **FR-010**: System MUST support shared tasks where multiple children can claim the same task and points are split equally
- **FR-011**: System MUST prevent duplicate task claims (first child to claim wins)
- **FR-012**: System MUST allow parents to reassign tasks if needed

#### Approval Workflow
- **FR-013**: System MUST notify all parents via email when a child suggests a new task
- **FR-014**: System MUST allow parents to approve task suggestions and assign point values
- **FR-015**: System MUST allow parents to reject task suggestions with the task moving to "Rejected" status
- **FR-016**: System MUST notify children when their suggested tasks are approved or rejected
- **FR-017**: System MUST notify parents via email when a child marks a task as complete
- **FR-018**: System MUST allow parents to inspect and approve task completions, awarding points upon approval
- **FR-019**: System MUST allow parents to reject task completions, returning the task to "In Progress" status
- **FR-020**: System MUST support email-based approvals with signed security tokens embedded in approval/rejection links

#### Points & Scoring
- **FR-021**: System MUST track points earned by each child with complete historical record
- **FR-022**: System MUST update points immediately upon parent approval of completed tasks
- **FR-023**: System MUST calculate shared task point splits automatically (equal division among assigned children)
- **FR-024**: System MUST allow parents to manually adjust points with audit trail justification
- **FR-025**: System MUST maintain a points log showing every award, deduction, and adjustment with timestamp and associated task

#### Sprint Management
- **FR-026**: System MUST allow parents to create sprints with name, start date, end date, prize title, and prize image
- **FR-027**: System MUST support only one active sprint at a time
- **FR-028**: System MUST accumulate points toward the active sprint's leaderboard during the sprint period
- **FR-029**: System MUST display sprint countdown showing days/hours remaining
- **FR-030**: System MUST determine and announce the sprint winner when the end date is reached
- **FR-031**: System MUST archive completed sprints with final standings and winner records
- **FR-032**: System MUST display the current sprint's prize information prominently on the dashboard

#### Leaderboard
- **FR-033**: System MUST display a real-time leaderboard showing all children ranked by current sprint points
- **FR-034**: System MUST update the leaderboard immediately when points are awarded
- **FR-035**: System MUST show each child their current ranking, points, and gap to next position
- **FR-036**: System MUST display total historical points separately from current sprint points

#### Notifications
- **FR-037**: System MUST send email notifications for: new task suggestions, task approvals/rejections, task completions, sprint start, sprint nearing end, and sprint winner announcement
- **FR-038**: System MUST include contextual action buttons in emails (approve/reject with signed tokens)
- **FR-039**: System MUST prevent replay attacks by validating token signatures and expiration timestamps
- **FR-040**: System MUST provide idempotent email actions (clicking the same link multiple times has no additional effect)

#### Audit & Transparency
- **FR-041**: System MUST log all parent actions (approvals, rejections, point adjustments, sprint creation) with timestamp and actor
- **FR-042**: System MUST allow parents to view complete audit history filtered by child, task, or date range
- **FR-043**: System MUST display point earning history to each child showing their completed tasks and points awarded

### Key Entities *(include if feature involves data)*

- **User**: Represents a family member with attributes: name, email, password hash, role (Parent/Child), total historical points, current sprint points
- **Task**: Represents a unit of work with attributes: title, description, photo URL (optional), status, point value, created by (user), approved by (user), assigned to (one or more users), shared flag, timestamps (created, approved, completed, reviewed)
- **Sprint**: Represents a competition period with attributes: name, start date, end date, prize title, prize description, prize image URL, active flag, winner (user reference), archived flag
- **Task Log Entry**: Represents an audit record with attributes: task reference, user (actor), action type (suggested, approved, rejected, claimed, completed, inspected), timestamp, notes
- **Points Log Entry**: Represents a point transaction with attributes: user reference, task reference, points awarded/deducted, timestamp, reason (completion, adjustment, correction)
- **Notification**: Represents an email notification with attributes: user recipient, type (suggestion, approval, completion, sprint event), message content, read flag, sent timestamp, action token (signed, expiring)

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Parents can approve or reject task suggestions within 1 minute directly from email without logging into the web app 95% of the time
- **SC-002**: Children can complete the full task cycle (suggest → claim → complete → earn points) in under 5 minutes for simple tasks
- **SC-003**: The leaderboard updates and displays new rankings within 2 seconds of point awards
- **SC-004**: At least 70% of task suggestions are approved within 24 hours of submission
- **SC-005**: Each child logs in and interacts with the system at least 2 times per week during active sprints
- **SC-006**: The system maintains 100% data persistence with no lost tasks or points after container restarts
- **SC-007**: The main dashboard loads in under 2 seconds on the local network
- **SC-008**: Parents can create a new sprint with prize details in under 3 minutes
- **SC-009**: Email notifications are delivered within 1 minute of the triggering action
- **SC-010**: The system supports up to 10 concurrent users and 10,000 total tasks without performance degradation

### Qualitative Outcomes

- **SC-011**: Children report increased motivation to complete household chores due to gamification and competition
- **SC-012**: Parents report reduced time spent managing and tracking household tasks compared to manual methods
- **SC-013**: Family members can understand and use the core features (suggest, approve, complete tasks) without training or documentation

## Assumptions

- Email infrastructure (SendGrid for production, MailHog for development) is available and configured
- Parents have access to email and will check it regularly for task notifications
- The system will be accessed primarily from desktop/tablet browsers on the local network
- All family members have basic computer literacy (can use web forms and click email links)
- The Unraid server hosting the Docker containers has sufficient resources (CPU, memory, storage) for the expected load
- Parents are trusted administrators and do not require additional approval workflows for their actions
- Prize fulfillment (e.g., purchasing and delivering Robux gift cards) happens outside the system
- Task photo uploads are small (< 5 MB) and used for documentation, not as formal proof of completion
- Time zone handling assumes all family members are in the same time zone (system uses server local time)
- Sprint periods are manually managed by parents; there is no automatic sprint creation or rollover

## Out of Scope

The following are explicitly out of scope for this feature:

- Mobile native apps (iOS/Android) - responsive web interface only
- Real-time collaboration or chat between family members
- Integration with external task management or calendar systems
- Automated task scheduling or recurring task generation
- AI-based point value suggestions or task effort estimation
- Image verification using computer vision to validate task completion from photos
- Multi-family or multi-household support (system designed for single household)
- Monetary payments or integration with payment processors
- Voice command integration (e.g., Alexa, Google Assistant)
- Advanced analytics, charts, or reporting dashboards beyond basic leaderboard
- User profile customization (avatars, themes, preferences)
- Social sharing or external leaderboard publication
- Task categories, tags, or advanced filtering/search
- Gamification elements beyond points and leaderboards (badges, achievements, levels)
- Parental controls or time-based restrictions (e.g., no tasks after bedtime)

## Dependencies

- Docker and Docker Compose environment on Unraid server
- PostgreSQL database container with persistent volume
- Email service provider (SendGrid API key for production)
- Nginx Proxy Manager for HTTPS reverse proxy and domain routing
- Node.js runtime environment (bundled in Docker container)
- External internet access for sending emails via SendGrid (production only)

## Constraints

- System must run entirely on self-hosted Unraid infrastructure (no cloud dependencies except email)
- Maximum 10 concurrent users (family size constraint)
- Email notifications must use transactional email service (SendGrid) to avoid spam filters
- All user data must remain on-premises (no external data storage or analytics)
- Must support modern browsers only (Chrome, Firefox, Safari, Edge - last 2 versions)
- Photo uploads limited to 5 MB per image
- Sprint duration must be at least 1 day and at most 90 days
- Task titles limited to 100 characters, descriptions to 500 characters
