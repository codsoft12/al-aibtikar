import type { NextFunction, Request, Response } from 'express';

import { AppError } from '../shared/errors/app-error.js';

export function notFoundMiddleware(_request: Request, _response: Response, next: NextFunction) {
  next(
    new AppError({
      code: 'ROUTE_NOT_FOUND',
      message: 'The requested API route does not exist.',
      statusCode: 404,
    }),
  );
}
