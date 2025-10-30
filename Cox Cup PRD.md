# 🏆 Product Requirements Document — The Cox House Cup

**Version:** 1.0  
**Owner:** Roger Cox  
**Last Updated:** October 2025  
**Status:** Draft — Development Ready  
**Primary Audience:** Internal family project; developer implementers

---

## 1. Purpose

The Cox House Cup is a gamified family web app that turns household chores and projects into a competition.  
Children can **suggest tasks** or **claim parent-assigned tasks**, earn points upon approval, and compete in **sprint-based competitions** for prizes like Robux gift cards.  
Parents act as moderators — reviewing, approving, and rewarding tasks — while the system handles notifications, points, and leaderboards.

---

## 2. Goals & Objectives

- Encourage initiative and responsibility through fun, competitive engagement.  
- Provide parents an efficient way to manage, verify, and reward completed work.  
- Make the process visually motivating with leaderboards and prize showcases.  
- Create a modular, self-hosted web app that runs on Unraid via Docker Compose.

---

## 3. Key Features

### 👧 Children
- Suggest new tasks with optional descriptions or photos.
- View and claim parent-created tasks.
- Mark assigned tasks as complete.
- Track earned points, total history, and current sprint standings.
- View prize graphics and sprint countdowns.

### 🧑‍💼 Parents
- Receive email notifications for new task suggestions.
- Approve or reject suggestions directly from the email.
- Assign point values during approval.
- Create new tasks directly within the app.
- Inspect and approve completed tasks after in-person review.
- Manually adjust points or reassign tasks if needed.
- Manage sprints: define start/end dates, prizes, and reset leaderboards.

### ⚙️ System
- Send transactional emails with one-click approval/rejection links.
- Update task status and notify users accordingly.
- Maintain audit logs for all parent actions.
- Automatically calculate shared task point splits.
- Maintain a real-time leaderboard by total points and current sprint.
- Persist all data in a local PostgreSQL database.

---

## 4. Core Workflow

### Task Creation & Approval
1. **Child Suggests Task:** enters title, description, and optional photo → triggers parent email notification.  
2. **Parent Email Approval:** clicks *Approve* or *Reject* in the email → system updates status and assigns point value.  
3. **Task Opens for Signup:** child(ren) can claim the task.  
4. **Task Completion:** assigned child marks as complete → triggers parent inspection notification.  
5. **Parent Inspection:** parent confirms completion → points awarded and leaderboard updated.

### Sprint System
- Parents define each “House Cup Sprint” (duration, prize title, and image).  
- Points earned during sprint accumulate toward that sprint’s leaderboard.  
- Upon sprint end, the winner is announced, prize logged, and history archived.

---

## 5. User Roles & Permissions

| Role | Capabilities |
|------|---------------|
| **Parent** | Create/approve tasks, manage points, manage sprints, approve completions |
| **Child** | Suggest tasks, claim tasks, mark completion, view points & leaderboard |
| **System** | Handle notifications, scoring, archiving, audit logs |

---

## 6. Feature Requirements by Category

### A. Authentication
- Simple username/password login (NextAuth).
- Role-based access control (Parent, Child).
- Optional “Remember Me” session persistence.

### B. Task Management
- Status states: *Suggested → Open → In Progress → Pending Review → Completed → Rejected.*
- Task attributes: title, description, points, assigned_to, created_by, approved_by, timestamps.
- Shared task support with automatic point division.

### C. Notifications
- Email notifications for:
  - New task suggestions.
  - Task completion ready for inspection.
  - Sprint start, nearing end, and winner announcement.
- Emails use embedded approval/rejection buttons (signed tokens).

### D. Leaderboard
- Displays all active children ordered by sprint points.
- Weekly/Monthly/Custom sprint filtering.
- Animated cup glow or confetti for winner reveal.

### E. Prizes
- Sprint prize: title, description, image, value.
- Prize showcased prominently on dashboard with countdown.

### F. Logging / Auditing
- Every approval, rejection, or completion logged.
- Viewable by parents for transparency.

---

## 7. Non-Functional Requirements

| Category | Description |
|-----------|--------------|
| **Performance** | Must load main dashboard in <2 seconds on local network. |
| **Scalability** | Support up to 10 users, <10K tasks total. |
| **Reliability** | Local Postgres persistence with weekly backups. |
| **Security** | bcrypt password hashing, signed email links, HTTPS via Nginx reverse proxy. |
| **Portability** | All components run under Docker Compose on Unraid. |
| **Maintainability** | Clean modular TypeScript codebase with Prisma schema management. |
| **Accessibility** | Responsive design, mobile-optimized dashboard. |

---

## 8. Tech Stack

| Layer | Technology |
|--------|-------------|
| **Frontend** | Next.js 14 (App Router), React Server Components, Tailwind CSS |
| **Backend** | Next.js API routes + Prisma ORM |
| **Database** | PostgreSQL (Docker container with persistent volume) |
| **Auth** | NextAuth (JWT-based sessions) |
| **Email** | NodeMailer + SendGrid (production) / MailHog (development) |
| **Containerization** | Docker Compose (Unraid deployment) |
| **Reverse Proxy** | Nginx Proxy Manager (existing Unraid setup) |

---

## 9. Database Schema Overview

| Table | Key Fields | Notes |
|-------|-------------|-------|
| `users` | id, name, email, password_hash, role | Parent or child |
| `tasks` | id, title, description, status, points, created_by, approved_by, assigned_to | Core unit of work |
| `sprints` | id, name, start_date, end_date, prize_title, prize_image_url | Defines competitions |
| `task_logs` | id, task_id, user_id, action, timestamp | Tracks approvals, completions |
| `notifications` | id, user_id, type, message, read | Alerts for approvals and completions |
| `points_log` | id, user_id, task_id, points_awarded, timestamp | Audit trail for scoring |

---

## 10. System Architecture

**Containers (Docker Compose):**
1. `web` — Next.js app (frontend + API routes)  
2. `db` — PostgreSQL (persistent data)  
3. `mail` — MailHog (development email testing)  
4. `nginx-proxy` — routes traffic via HTTPS to `web`  
5. (Optional) `watchtower` — auto-update containers nightly

---

## 11. User Flows (High-Level)

**Task Suggestion Flow**  
→ Child submits form → Backend saves pending task → Parent notified by email → Parent approves → Task moves to “Open”.

**Completion Flow**  
→ Child marks complete → Parent notified → Parent inspects & approves → Points awarded → Leaderboard updates.

**Sprint Cycle**  
→ Parent creates sprint → System counts points within date range → Sprint ends → Cup awarded → Archive snapshot.

---

## 12. Success Metrics
- >70% of tasks approved within 24 hours of submission.  
- Weekly engagement: each child logs in ≥2 times per sprint.  
- Consistent data persistence with no lost tasks or points after restart.  
- Parents can complete approval directly from email without login 95% of the time.

---

## 13. Future Enhancements
- Mobile PWA support (installable web app).  
- Voice command integration (e.g., “Hey Google, mark my task complete”).  
- AI-based point suggestions based on task effort.  
- Image verification using Vision API for task proof.  
- Seasonal “House Cup” long-term leaderboard.
