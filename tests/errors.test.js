import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { buildApp } from '../src/app.js';

describe('Global Error & 404 Handlers', () =>
{
  test('returns standardized 404 JSON for unmatched routes', async (t) =>
  {
    const app = await buildApp();
    t.after(() => app.close());

    const res = await app.inject({
      method: 'GET',
      url: '/does-not-exist',
    });

    assert.equal(res.statusCode, 404);
    assert.deepEqual(res.json(), {
      statusCode: 404,
      error: 'NotFoundError',
      message: 'Route GET /does-not-exist not found',
    });
  });

  test('returns 400 with validation details when schema validation fails', async (t) =>
  {
    const app = await buildApp();
    t.after(() => app.close());

    // Register a test-only route with strict body validation
    app.post('/test-validate', {
      schema: {
        body: {
          type: 'object',
          required: ['email'],
          properties: {
            email: { type: 'string', format: 'email' },
          },
        },
      },
    }, async () => ({ ok: true }));

    const res = await app.inject({
      method: 'POST',
      url: '/test-validate',
      payload: { email: 'not-an-email' },
    });

    const body = res.json();
    assert.equal(res.statusCode, 400);
    assert.equal(body.statusCode, 400);
    assert.ok(Array.isArray(body.validation));
    assert.ok(body.validation.length > 0);
  });

  test('exposes error message and stack trace on 500 outside production', async (t) =>
  {
    const originalEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'development';
    t.after(() =>
    {
      process.env.NODE_ENV = originalEnv;
    });

    const app = await buildApp();
    t.after(() => app.close());

    app.get('/test-crash', async () =>
    {
      throw new Error('Database connection exploded');
    });

    const res = await app.inject({
      method: 'GET',
      url: '/test-crash',
    });

    const body = res.json();
    assert.equal(res.statusCode, 500);
    assert.equal(body.message, 'Database connection exploded');
    assert.equal(typeof body.stack, 'string');
  });

  test('hides internal message and stack trace on 500 in production', async (t) =>
  {
    const originalEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'production';
    t.after(() =>
    {
      process.env.NODE_ENV = originalEnv;
    });

    const app = await buildApp();
    t.after(() => app.close());

    app.get('/test-crash-prod', async () =>
    {
      throw new Error('Sensitive internal failure');
    });

    const res = await app.inject({
      method: 'GET',
      url: '/test-crash-prod',
    });

    const body = res.json();
    assert.equal(res.statusCode, 500);
    assert.equal(body.statusCode, 500);
    assert.equal(body.message, 'Internal Server Error');
    assert.equal(body.stack, undefined);
  });
});
