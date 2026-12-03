/**
 * User routes plugin (auto-mounted at /users)
 * @type {FastifyPlugin}
 */
const userRoutes = async function userRoutes (fastify)
{
  fastify.get('/:id', {
    schema: {
      params: {
        type: 'object',
        required: ['id'],
        properties: {
          id: { type: 'string', minLength: 1 },
        },
      },
    },
  }, async (request, reply) =>
  {
    const { id } = /** @type {{ id: string }} */ (request.params);

    if (id === '0')
    {
      return reply.notFound('User not found');
    }

    /** @type {User} */
    const user = {
      id,
      email: 'dev@example.com',
      role: 'admin',
    };

    return reply.send(user);
  });
}

export default userRoutes;