// Fastify factory & @fastify/autoload setup

import path from 'node:path';
import Fastify from 'fastify';
import autoload from '@fastify/autoload';
import helmet from '@fastify/helmet';
import cors from '@fastify/cors';

/**
 * Builds and configures the Fastify application.
 * @param {import('fastify').FastifyServerOptions} [opts]
 * @returns {Promise<import('fastify').FastifyInstance>}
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
  await app.register(autoload, {
    dir: path.join(import.meta.dirname, 'routes'),
  });

  return app;
}
