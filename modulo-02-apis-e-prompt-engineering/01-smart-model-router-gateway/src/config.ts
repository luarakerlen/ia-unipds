console.assert(
	process.env.OPENROUTER_API_KEY,
	'OPENROUTER_API_KEY is not set in env variables',
);

export type ModelConfig = {
	apiKey: string;
	httpReferer: string;
	xTitle: string;
	port: number;
	models: string[];
	temperature: number;
  maxTokens: number;
  systemPrompt: string;
  provider: {
    sort: {
      by: string,
      partition: string,
    }
  }
};

export const config: ModelConfig = {
	apiKey: process.env.OPENROUTER_API_KEY,
	httpReferer: 'http://pos-ia.com',
	xTitle: 'SmartModelRouterGateway',
	port: 3000,
	models: [
    'inclusionai/ling-3.0-flash:free',
    'nvidia/nemotron-3-nano-30b-a3b:free',
    'poolside/laguna-s-2.1:free'
  ],
	temperature: 0.2,
  maxTokens: 100,
  systemPrompt: 'You are a helpful assistant ans you should respond in pt-br.',
  provider: {
    sort: {
      by: 'price',
      partition: 'none',
    }
  }
};
