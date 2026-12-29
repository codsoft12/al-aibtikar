import { Router } from 'express';

export const healthRouter = Router();

healthRouter.get('/live', (_request, response) => {
  response.status(200).json({
    data: {
      service: 'al-aibtikar-api',
      status: 'ok',
      timestamp: new Date().toISOString(),
    },
  });
});

healthRouter.get('/ready', (_request, response) => {
  response.status(200).json({
    data: {
      checks: {
        process: 'ok',
      },
      service: 'al-aibtikar-api',
      status: 'ok',
      timestamp: new Date().toISOString(),
    },
  });
});
