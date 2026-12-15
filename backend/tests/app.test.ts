import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { createApi } from '../src/app.ts';

test('HTTP API', async (t) => {
  const api = createApi().listen(0, '127.0.0.1');
  t.after(() => api.close());
  await once(api, 'listening');
  const address = api.address();
  assert.ok(address && typeof address !== 'string');
  const url = `http://127.0.0.1:${address.port}`;

  await t.test('reports service health without caching', async () => {
    const response = await fetch(url + '/health');
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    assert.deepEqual(await response.json(), { service: 'lootopia', status: 'ok' });
  });

  await t.test('rejects writes', async () => {
    const response = await fetch(url + '/health', { method: 'POST' });
    assert.equal(response.status, 405);
    assert.equal(response.headers.get('allow'), 'GET');
  });

  await t.test('returns 404 for unknown paths', async () => {
    const response = await fetch(url + '/missing');
    assert.equal(response.status, 404);
  });
});
