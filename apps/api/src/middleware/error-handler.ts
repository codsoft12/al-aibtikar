import type { ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';

import { env } from '../config/env.js';
import { logger } from '../config/logger.js';
import { AppError } from '../shared/errors/app-error.js';

function mapZodIssues(error: ZodError) {
  return error.issues.reduce<Record<string, string[]>>((issues, issue) => {
    const path = issue.path.join('.') || 'request';
    issues[path] = [...(issues[path] ?? []), issue.message];
    return issues;
  }, {});
}

export const errorHandler: ErrorRequestHandler = (error, request, response, _next) => {
  if (error instanceof ZodError) {
    response.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        fieldErrors: mapZodIssues(error),
        message: 'The request contains invalid fields.',
        requestId: request.requestId,
      },
    });
    return;
  }

  if (error instanceof AppError) {
    response.status(error.statusCode).json({
      error: {
        code: error.code,
        ...(error.details ? { fieldErrors: error.details } : {}),
        message: error.message,
        requestId: request.requestId,
      },
    });
    return;
  }

  logger.error(
    {
      error,
      requestId: request.requestId,
      route: request.originalUrl,
    },
    'Unhandled request error',
  );

  response.status(500).json({
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message:
        env.NODE_ENV === 'production'
          ? 'An unexpected error occurred.'
          : 'An unexpected error occurred. Review the server log with the request ID.',
      requestId: request.requestId,
    },
  });
};
