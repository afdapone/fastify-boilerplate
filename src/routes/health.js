/**
 * Health check route
 * @type {import('fastify').FastifyPluginAsync}
 */
export default async function healthRoutes (fastify)
{
  fastify.get('/health', {
    schema: {
      response: {
        200: {
          type: 'object',
          properties: {
            status: { type: 'string' },
            uptime: { type: 'number' },
            env: { type: 'string' },
          },
        },
      },
    },
  }, async () =>
  {
    return {
      status: 'ok',
      uptime: process.uptime(),
      env: fastify.config.nodeEnv, // Typed via types/index.d.ts!
    };
  });
}
