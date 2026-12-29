import { randomUUID } from 'node:crypto';

import type { NextFunction, Request, Response } from 'express';

const trustedRequestId = /^[A-Za-z0-9._-]{8,128}$/;

export function requestIdMiddleware(request: Request, response: Response, next: NextFunction) {
  const incomingRequestId = request.header('x-request-id');
  const requestId =
    incomingRequestId && trustedRequestId.test(incomingRequestId)
      ? incomingRequestId
      : randomUUID();

  request.requestId = requestId;
  response.setHeader('x-request-id', requestId);
  next();
}
