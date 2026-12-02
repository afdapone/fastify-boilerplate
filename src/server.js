// Entry point & graceful shutdown

import { buildApp } from './app.js';

const app = await buildApp({
  logger: true,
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
