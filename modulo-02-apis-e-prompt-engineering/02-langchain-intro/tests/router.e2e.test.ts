import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from '../src/server.ts';

console.assert(
	process.env.OPENROUTER_API_KEY,
	'OPENROUTER_API_KEY is not set in env variables',
);

test('routes to cheapest model by default', async () => {
	const app = createServer();

	const response = await app.inject({
		method: 'POST',
		url: '/chat',
		body: { question: 'O que é a inteligência artificial?' },
	});

	assert.equal(response.statusCode, 200);
});
