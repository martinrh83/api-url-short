/**
 * Base Application Error
 */
export abstract class AppError extends Error {
  constructor(
    public statusCode: number,
    public override message: string,
    public code: string,
    public errors?: Array<{ field: string; message: string }>,
    public isOperational = true,
  ) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * 400 Bad Request
 */
export class BadRequestError extends AppError {
  constructor(
    message = "Bad Request",
    errors?: Array<{ field: string; message: string }>,
  ) {
    super(400, message, "BAD_REQUEST", errors);
  }
}

/**
 * 401 Unauthorized
 */
export class UnauthorizedError extends AppError {
  constructor(
    message = "Unauthorized",
    errors?: Array<{ field: string; message: string }>,
  ) {
    super(401, message, "UNAUTHORIZED", errors);
  }
}

/**
 * 403 Forbidden
 */
export class ForbiddenError extends AppError {
  constructor(
    message = "Forbidden",
    errors?: Array<{ field: string; message: string }>,
  ) {
    super(403, message, "FORBIDDEN", errors);
  }
}

/**
 * 404 Not Found
 */
export class NotFoundError extends AppError {
  constructor(
    message = "Resource not found",
    errors?: Array<{ field: string; message: string }>,
  ) {
    super(404, message, "NOT_FOUND", errors);
  }
}

/**
 * 409 Conflict
 */
export class ConflictError extends AppError {
  constructor(
    message = "Resource conflict",
    errors?: Array<{ field: string; message: string }>,
  ) {
    super(409, message, "CONFLICT", errors);
  }
}

/**
 * 422 Unprocessable Entity (Validation Error)
 */
export class ValidationError extends AppError {
  constructor(
    message = "Validation failed",
    errors?: Array<{ field: string; message: string }>,
  ) {
    super(422, message, "VALIDATION_ERROR", errors);
  }
}

/**
 * 429 Too Many Requests
 */
export class TooManyRequestsError extends AppError {
  constructor(
    message = "Too many requests",
    errors?: Array<{ field: string; message: string }>,
  ) {
    super(429, message, "TOO_MANY_REQUESTS", errors);
  }
}

/**
 * 500 Internal Server Error
 */
export class InternalServerError extends AppError {
  constructor(
    message = "Internal server error",
    errors?: Array<{ field: string; message: string }>,
  ) {
    super(500, message, "INTERNAL_SERVER_ERROR", errors);
  }
}

/**
 * 503 Service Unavailable
 */
export class ServiceUnavailableError extends AppError {
  constructor(
    message = "Service unavailable",
    errors?: Array<{ field: string; message: string }>,
  ) {
    super(503, message, "SERVICE_UNAVAILABLE", errors);
  }
}
