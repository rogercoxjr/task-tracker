import jwt from 'jsonwebtoken';

const SECRET = process.env.ACTION_TOKEN_SECRET || 'default-secret-change-me';

export interface ActionTokenPayload {
  notificationId: string;
  userId: string;
  action: 'APPROVE_TASK' | 'REJECT_TASK' | 'APPROVE_COMPLETION' | 'REJECT_COMPLETION';
  taskId: string;
  points?: number;
  exp?: number;
}

/**
 * Sign a JWT token for email action links
 */
export function signActionToken(
  payload: Omit<ActionTokenPayload, 'exp'>,
  expiresInDays: number = 7
): string {
  const expiresIn = `${expiresInDays}d`;

  return jwt.sign(payload, SECRET, {
    expiresIn,
    issuer: 'cox-house-cup',
  });
}

/**
 * Verify and decode a JWT action token
 */
export function verifyActionToken(token: string): ActionTokenPayload {
  try {
    const decoded = jwt.verify(token, SECRET, {
      issuer: 'cox-house-cup',
    }) as ActionTokenPayload;

    return decoded;
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new Error('Action link has expired');
    }
    if (error instanceof jwt.JsonWebTokenError) {
      throw new Error('Invalid action link');
    }
    throw new Error('Failed to verify action link');
  }
}

/**
 * Check if a token is expired without throwing
 */
export function isTokenExpired(token: string): boolean {
  try {
    jwt.verify(token, SECRET);
    return false;
  } catch (error) {
    return error instanceof jwt.TokenExpiredError;
  }
}

/**
 * Decode token without verification (for inspection)
 */
export function decodeActionToken(token: string): ActionTokenPayload | null {
  try {
    return jwt.decode(token) as ActionTokenPayload;
  } catch {
    return null;
  }
}

/**
 * Get TTL for token type from environment
 */
export function getTokenTTL(
  action: 'APPROVE_TASK' | 'REJECT_TASK' | 'APPROVE_COMPLETION' | 'REJECT_COMPLETION'
): number {
  if (action === 'APPROVE_TASK' || action === 'REJECT_TASK') {
    return parseInt(
      process.env.ACTION_TOKEN_SUGGESTION_TTL_DAYS || '7',
      10
    );
  }
  return parseInt(
    process.env.ACTION_TOKEN_COMPLETION_TTL_DAYS || '14',
    10
  );
}
