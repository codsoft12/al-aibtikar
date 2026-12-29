import 'dotenv/config';

import { createApp } from './app.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';

const app = createApp();
const server = app.listen(env.API_PORT, '127.0.0.1', () => {
  logger.info({ port: env.API_PORT }, 'AL-AIBTIKAR API foundation started');
});

function shutdown(signal: string) {
  logger.info({ signal }, 'Shutting down API foundation');
  server.close((error) => {
    if (error) {
      logger.error({ error }, 'API shutdown failed');
      process.exitCode = 1;
    }
  });
}

process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));
