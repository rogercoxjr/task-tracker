import { NextResponse } from 'next/server';
import { getErrorMessage, getStatusCode, isAppError } from './errors';

export interface ApiSuccessResponse<T = unknown> {
  success: true;
  data: T;
  message?: string;
  meta?: {
    page?: number;
    pageSize?: number;
    total?: number;
    [key: string]: unknown;
  };
}

export interface ApiErrorResponse {
  success: false;
  error: {
    message: string;
    code?: string;
    field?: string;
    details?: unknown;
  };
}

export type ApiResponse<T = unknown> = ApiSuccessResponse<T> | ApiErrorResponse;

/**
 * Create a success response
 */
export function success<T>(
  data: T,
  options?: {
    message?: string;
    status?: number;
    meta?: ApiSuccessResponse['meta'];
  }
): NextResponse<ApiSuccessResponse<T>> {
  const response: ApiSuccessResponse<T> = {
    success: true,
    data,
    ...(options?.message && { message: options.message }),
    ...(options?.meta && { meta: options.meta }),
  };

  return NextResponse.json(response, { status: options?.status || 200 });
}

/**
 * Create an error response
 */
export function error(
  error: unknown,
  options?: {
    message?: string;
    code?: string;
    details?: unknown;
  }
): NextResponse<ApiErrorResponse> {
  const statusCode = getStatusCode(error);
  const message = options?.message || getErrorMessage(error);
  const code = options?.code || (isAppError(error) ? error.code : undefined);

  const response: ApiErrorResponse = {
    success: false,
    error: {
      message,
      ...(code && { code }),
      ...(options?.details && { details: options.details }),
    },
  };

  // Log error in development
  if (process.env.NODE_ENV === 'development') {
    console.error('API Error:', error);
  }

  return NextResponse.json(response, { status: statusCode });
}

/**
 * Create a validation error response
 */
export function validationError(
  message: string,
  field?: string
): NextResponse<ApiErrorResponse> {
  const response: ApiErrorResponse = {
    success: false,
    error: {
      message,
      code: 'VALIDATION_ERROR',
      ...(field && { field }),
    },
  };

  return NextResponse.json(response, { status: 400 });
}

/**
 * Create a not found response
 */
export function notFound(
  resource: string,
  id?: string
): NextResponse<ApiErrorResponse> {
  const message = id
    ? `${resource} with id ${id} not found`
    : `${resource} not found`;

  const response: ApiErrorResponse = {
    success: false,
    error: {
      message,
      code: 'NOT_FOUND',
    },
  };

  return NextResponse.json(response, { status: 404 });
}

/**
 * Create an unauthorized response
 */
export function unauthorized(
  message: string = 'Authentication required'
): NextResponse<ApiErrorResponse> {
  const response: ApiErrorResponse = {
    success: false,
    error: {
      message,
      code: 'UNAUTHORIZED',
    },
  };

  return NextResponse.json(response, { status: 401 });
}

/**
 * Create a forbidden response
 */
export function forbidden(
  message: string = 'Insufficient permissions'
): NextResponse<ApiErrorResponse> {
  const response: ApiErrorResponse = {
    success: false,
    error: {
      message,
      code: 'FORBIDDEN',
    },
  };

  return NextResponse.json(response, { status: 403 });
}
