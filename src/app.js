// Fastify factory & @fastify/autoload setup

import path from 'node:path';
import Fastify from 'fastify';
import autoload from '@fastify/autoload';
import helmet from '@fastify/helmet';
import cors from '@fastify/cors';

/**
 * Builds and configures the Fastify application.
 * @param {FastifyOptions} [opts]
 * @returns {Promise<FastifyApp>}
 */
export async function buildApp (opts = {})
{
  const app = Fastify(opts);

  await app.register(helmet);
  await app.register(cors, { origin: true });

  // Auto-load shared plugins
  await app.register(autoload, {
    dir: path.join(import.meta.dirname, 'plugins'),
  });

  // Auto-load routes (folder structure maps to URL prefixes)
  // By default, @fastify/autoload skips files that don't have a default export
  await app.register(autoload, {
    dir: path.join(import.meta.dirname, 'routes'),
  });

  // Global error handler
  app.setErrorHandler(
    // useUnknownInCatchVariables is enabled via "strict": true in jsconfig.json
    // TypeScript flags error as unknown. hence, FastifyError is added toglobal types in types/index.d.ts
    /** @param {AppError} error */
    (error, request, reply) =>
  {
    const statusCode = error.statusCode ?? 500;
    const isServerError = statusCode >= 500;
    const isProd = app.config?.nodeEnv === 'production';

    // Log 5xx errors as error, 4xx client/validation errors as warn
    if (isServerError)
    {
      request.log.error({ err: error }, 'Unhandled server error');
    } else
    {
      request.log.warn({ statusCode, msg: error.message }, 'Client request error');
    }

    return reply.status(statusCode).send({
      statusCode,
      error: error.name || 'Error',
      // Mask raw internal messages on 500s in production
      message: isServerError && isProd ? 'Internal Server Error' : error.message,
      // Include JSON Schema validation details when present
      ...(error.validation && { validation: error.validation }),
      // Only expose stack traces outside production
      ...(!isProd && error.stack && { stack: error.stack }),
    });
  });

  // Global 404 handler for unmatched routes
  app.setNotFoundHandler((request, reply) =>
  {
    request.log.warn({ method: request.method, url: request.url }, 'Route not found');

    return reply.status(404).send({
      statusCode: 404,
      error: 'NotFoundError',
      message: `Route ${request.method} ${request.url} not found`,
    });
  });

  return app;
}
