import { createServer } from 'node:http';

export function createApi() {
  return createServer((request, response) => {
    response.setHeader('Content-Type', 'application/json; charset=utf-8');
    response.setHeader('Cache-Control', 'no-store');

    if (request.url?.split('?')[0] !== '/health') {
      response.writeHead(404).end(JSON.stringify({ error: 'Not found' }));
      return;
    }

    if (request.method !== 'GET') {
      response.writeHead(405, { Allow: 'GET' }).end(JSON.stringify({ error: 'Method not allowed' }));
      return;
    }

    response.end(JSON.stringify({ service: 'lootopia', status: 'ok' }));
  });
}
