import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from '../src/server.ts';
import { config } from '../src/config.ts';
import type { LLMResponse } from '../src/openrouterService.ts';
import { OpenRouterService } from '../src/openrouterService.ts';

console.assert(
	process.env.OPENROUTER_API_KEY,
	'OPENROUTER_API_KEY is not set in env variables',
);

test('routes to cheapest model by default', async () => {
	const customConfig = {
		...config,
		provider: {
			...config.provider,
			sort: {
				...config.provider.sort,
				by: 'price',
			},
		},
	};

	const routerService = new OpenRouterService(customConfig);
	const app = createServer(routerService);

	const response = await app.inject({
		method: 'POST',
		url: '/chat',
		body: { question: 'O que é a inteligência artificial?' },
	});

	assert.equal(response.statusCode, 200);
	const body = response.json() as LLMResponse;

	assert.equal(body.model, 'inclusionai/ling-3.0-flash:free');
});

test('routes to highest throughput model by default', async () => {
	const customConfig = {
		...config,
		provider: {
			...config.provider,
			sort: {
				...config.provider.sort,
				by: 'throughput',
			},
		},
	};

	const routerService = new OpenRouterService(customConfig);
	const app = createServer(routerService);

	const response = await app.inject({
		method: 'POST',
		url: '/chat',
		body: { question: 'O que é a inteligência artificial?' },
	});

	assert.equal(response.statusCode, 200);
	const body = response.json() as LLMResponse;

	assert.equal(body.model, 'nvidia/nemotron-3-nano-30b-a3b:free');
});

test('routes to lowest latency model by default', async () => {
	const customConfig = {
		...config,
		provider: {
			...config.provider,
			sort: {
				...config.provider.sort,
				by: 'latency',
			},
		},
	};

	const routerService = new OpenRouterService(customConfig);
	const app = createServer(routerService);

	const response = await app.inject({
		method: 'POST',
		url: '/chat',
		body: { question: 'O que é a inteligência artificial?' },
	});

	assert.equal(response.statusCode, 200);
	const body = response.json() as LLMResponse;

	assert.equal(body.model, 'nvidia/nemotron-3-nano-30b-a3b:free');
});
