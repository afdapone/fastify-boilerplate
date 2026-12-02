// Standard HTTP error helpers

import fp from 'fastify-plugin';
import sensible from '@fastify/sensible';

/**
 * Registers @fastify/sensible for standardized HTTP errors (e.g. reply.notFound()).
 * @type {import('fastify').FastifyPluginAsync}
 */
export default fp(async function sensiblePlugin (fastify)
{
  await fastify.register(sensible);
}, {
  name: 'sensible',
});
