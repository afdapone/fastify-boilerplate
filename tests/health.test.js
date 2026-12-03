import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { buildApp } from '../src/app.js';

describe('Health Check API', () =>
{
  test('GET /health returns status, uptime, and environment', async (t) =>
  {
    const app = await buildApp();
    t.after(() => app.close());

    const res = await app.inject({
      method: 'GET',
      url: '/health',
    });

    const body = res.json();
    assert.equal(res.statusCode, 200);
    assert.equal(body.status, 'ok');
    assert.equal(typeof body.uptime, 'number');
    assert.equal(typeof body.env, 'string');
  });
});
