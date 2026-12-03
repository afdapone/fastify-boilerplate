// Entry point & graceful shutdown

import { buildApp } from './app.js';

const isTest = process.env.NODE_ENV === 'test';
const isProd = process.env.NODE_ENV === 'production';
const logRedaction = {
  paths: [
    'req.headers.authorization',
    'req.headers.cookie',
    'req.body.password',
    'req.body.token',
    'req.body.refreshToken',
    '*.password',
    '*.secret',
    '*.token',
  ],
  censor: '[REDACTED]',
};

const app = await buildApp({
  logger: isTest || isProd ? {
    level: process.env.LOG_LEVEL || 'info',
    // Remove pid and hostname from every JSON log line
    base: undefined,
    // Automatically redact tokens, secrets, and passwords anywhere in logs
    redact: logRedaction
  } : {
    redact: logRedaction,
    transport: {
      targets: [{
        target: 'pino-pretty',
        options: {
          colorize: true,
          singleLine: true,
          translateTime: 'SYS:standard',
          ignore: 'pid,hostname,reqId'
        }
      }]
    }
  }
});

const port = Number(process.env.PORT) || 3000;
const host = process.env.HOST || '0.0.0.0';

// Graceful shutdown
for (const signal of ['SIGINT', 'SIGTERM'])
{
  process.on(signal, async () =>
  {
    app.log.info(`Received ${signal}, closing server...`);
    await app.close();
    process.exit(0);
  });
}

try
{
  await app.listen({ port, host });
} catch (err)
{
  app.log.error(err);
  process.exit(1);
}
