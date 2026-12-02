import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { buildApp } from '../src/app.js';

describe('Users API', () =>
{
  test('GET /users/:id returns user object', async (t) =>
  {
    const app = await buildApp();
    t.after(() => app.close());

    const res = await app.inject({
      method: 'GET',
      url: '/users/42',
    });

    assert.equal(res.statusCode, 200);
    assert.deepEqual(res.json(), {
      id: '42',
      email: 'dev@example.com',
      role: 'admin',
    });
  });

  test('GET /users/0 returns 404 via @fastify/sensible', async (t) =>
  {
    const app = await buildApp();
    t.after(() => app.close());

    const res = await app.inject({
      method: 'GET',
      url: '/users/0',
    });

    assert.equal(res.statusCode, 404);
  });
});
