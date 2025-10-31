/**
 * Email template utilities and exports
 */

const baseStyles = `
  body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
  .container { max-width: 600px; margin: 0 auto; padding: 20px; }
  .header { background-color: #4F46E5; color: white; padding: 20px; text-align: center; }
  .content { background-color: #f9fafb; padding: 20px; }
  .button {
    display: inline-block;
    padding: 12px 24px;
    margin: 10px 5px;
    background-color: #4F46E5;
    color: white;
    text-decoration: none;
    border-radius: 5px;
  }
  .button-secondary { background-color: #6B7280; }
  .button-danger { background-color: #EF4444; }
  .footer { text-align: center; padding: 20px; color: #6B7280; font-size: 12px; }
  .task-details { background-color: white; padding: 15px; margin: 15px 0; border-radius: 5px; }
`;

interface TaskSuggestionData {
  parentName: string;
  childName: string;
  taskTitle: string;
  taskDescription: string;
  suggestedPoints: number;
  approveUrl: string;
  rejectUrl: string;
  viewUrl: string;
}

export function getTaskSuggestionEmailTemplate(data: TaskSuggestionData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>${baseStyles}</style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>📋 New Task Suggested</h1>
        </div>
        <div class="content">
          <p>Hi ${data.parentName},</p>
          <p><strong>${data.childName}</strong> has suggested a new task for approval:</p>

          <div class="task-details">
            <h2>${data.taskTitle}</h2>
            ${data.taskDescription ? `<p>${data.taskDescription}</p>` : ''}
            <p><strong>Suggested Points:</strong> ${data.suggestedPoints}</p>
          </div>

          <p>You can approve or reject this task with one click:</p>

          <div style="text-align: center;">
            <a href="${data.approveUrl}" class="button">✅ Approve</a>
            <a href="${data.rejectUrl}" class="button button-danger">❌ Reject</a>
          </div>

          <p style="margin-top: 20px;">
            Or <a href="${data.viewUrl}">view task details</a> to review before deciding.
          </p>
        </div>
        <div class="footer">
          <p>Cox House Cup - Gamified Family Chore Tracking</p>
          <p>This link will expire in 7 days</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

interface TaskCompletionData {
  parentName: string;
  childName: string;
  taskTitle: string;
  taskDescription: string;
  points: number;
  photoUrl?: string | null;
  approveUrl: string;
  rejectUrl: string;
  viewUrl: string;
}

export function getTaskCompletionEmailTemplate(data: TaskCompletionData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>${baseStyles}</style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✅ Task Completed</h1>
        </div>
        <div class="content">
          <p>Hi ${data.parentName},</p>
          <p><strong>${data.childName}</strong> has marked a task as complete:</p>

          <div class="task-details">
            <h2>${data.taskTitle}</h2>
            ${data.taskDescription ? `<p>${data.taskDescription}</p>` : ''}
            <p><strong>Points:</strong> ${data.points}</p>
            ${data.photoUrl ? `<p><img src="${data.photoUrl}" alt="Task photo" style="max-width: 100%; border-radius: 5px;" /></p>` : ''}
          </div>

          <p>Please inspect the work and approve or reject completion:</p>

          <div style="text-align: center;">
            <a href="${data.approveUrl}" class="button">✅ Approve & Award Points</a>
            <a href="${data.rejectUrl}" class="button button-danger">❌ Reject</a>
          </div>

          <p style="margin-top: 20px;">
            Or <a href="${data.viewUrl}">view task details</a> for more information.
          </p>
        </div>
        <div class="footer">
          <p>Cox House Cup - Gamified Family Chore Tracking</p>
          <p>This link will expire in 14 days</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

interface SprintStartData {
  userName: string;
  sprintName: string;
  prizeTitle: string;
  endDate: string;
  dashboardUrl: string;
}

export function getSprintStartEmailTemplate(data: SprintStartData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>${baseStyles}</style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🏆 New Sprint Started!</h1>
        </div>
        <div class="content">
          <p>Hi ${data.userName},</p>
          <p>A new sprint has started: <strong>${data.sprintName}</strong></p>

          <div class="task-details">
            <h2>Prize: ${data.prizeTitle}</h2>
            <p><strong>Ends:</strong> ${data.endDate}</p>
          </div>

          <p>Complete tasks to earn points and win the competition!</p>

          <div style="text-align: center;">
            <a href="${data.dashboardUrl}" class="button">📊 View Dashboard</a>
          </div>
        </div>
        <div class="footer">
          <p>Cox House Cup - Gamified Family Chore Tracking</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

interface SprintEndingSoonData {
  userName: string;
  sprintName: string;
  hoursRemaining: number;
  leaderboardUrl: string;
}

export function getSprintEndingSoonEmailTemplate(data: SprintEndingSoonData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>${baseStyles}</style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>⏰ Sprint Ending Soon!</h1>
        </div>
        <div class="content">
          <p>Hi ${data.userName},</p>
          <p>The <strong>${data.sprintName}</strong> sprint is ending in ${data.hoursRemaining} hours!</p>

          <p>This is your last chance to complete tasks and climb the leaderboard.</p>

          <div style="text-align: center;">
            <a href="${data.leaderboardUrl}" class="button">📊 Check Leaderboard</a>
          </div>
        </div>
        <div class="footer">
          <p>Cox House Cup - Gamified Family Chore Tracking</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

interface SprintWinnerData {
  winnerName: string;
  sprintName: string;
  points: number;
  prizeTitle: string;
  dashboardUrl: string;
}

export function getSprintWinnerEmailTemplate(data: SprintWinnerData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>${baseStyles}</style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎉 Congratulations!</h1>
        </div>
        <div class="content">
          <p>Hi ${data.winnerName},</p>
          <p><strong>You won the ${data.sprintName} sprint!</strong></p>

          <div class="task-details">
            <h2>🏆 Winner!</h2>
            <p><strong>Your Score:</strong> ${data.points} points</p>
            <p><strong>Prize:</strong> ${data.prizeTitle}</p>
          </div>

          <p>Great job completing all those tasks! Claim your prize and get ready for the next sprint.</p>

          <div style="text-align: center;">
            <a href="${data.dashboardUrl}" class="button">📊 View Dashboard</a>
          </div>
        </div>
        <div class="footer">
          <p>Cox House Cup - Gamified Family Chore Tracking</p>
        </div>
      </div>
    </body>
    </html>
  `;
}
