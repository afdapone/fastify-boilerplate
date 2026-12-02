import fp from 'fastify-plugin';

/**
 * Parses and attaches typed app config to the Fastify instance.
 * @param {FastifyApp} fastify
 */
async function envPlugin (fastify)
{
  /** @type {AppConfig} */
  const config = {
    port: Number(process.env.PORT) || 3000,
    host: process.env.HOST || '0.0.0.0',
    nodeEnv: process.env.NODE_ENV || 'development',
    logLevel: process.env.LOG_LEVEL || 'info',
  };

  fastify.decorate('config', config);
}

export default fp(envPlugin, {
  name: 'env-config',
});
