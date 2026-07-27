import Fastify from 'fastify';

export const createServer = () => {
	const app = Fastify({ logger: false });

	app.post(
		'/chat',
		{
			schema: {
				body: {
					type: 'object',
					required: ['question'],
					properties: {
						question: { type: 'string', minLength: 5 },
					},
				},
			},
		},
		async (request, reply) => {
			try {
				const { question } = request.body as { question: string };
				reply.send('response ok');
			} catch (error) {
				console.error({ error }, 'Error handling /chat request');
				return reply.code(500);
			}
		},
	);

	return app;
};
