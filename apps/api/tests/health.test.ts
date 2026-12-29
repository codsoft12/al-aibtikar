import request from 'supertest';
import { describe, expect, it } from 'vitest';

import { createApp } from '../src/app.js';

describe('health routes', () => {
  it('returns a live service response with a request ID', async () => {
    const response = await request(createApp()).get('/api/v1/health/live');

    expect(response.status).toBe(200);
    expect(response.headers['x-request-id']).toBeTypeOf('string');
    expect(response.body).toMatchObject({
      data: {
        service: 'al-aibtikar-api',
        status: 'ok',
      },
    });
  });

  it('uses the centralized error contract for unknown routes', async () => {
    const response = await request(createApp()).get('/api/v1/unknown');

    expect(response.status).toBe(404);
    expect(response.body.error).toMatchObject({
      code: 'ROUTE_NOT_FOUND',
      message: 'The requested API route does not exist.',
    });
    expect(response.body.error.requestId).toBeTypeOf('string');
  });
});
