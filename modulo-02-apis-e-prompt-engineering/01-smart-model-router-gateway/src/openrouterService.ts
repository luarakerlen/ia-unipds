import { OpenRouter } from '@openrouter/sdk';
import { config } from './config.ts';
import type { ModelConfig } from './config.ts';
import type { ChatGenerationParams } from '@openrouter/sdk/models';

export type LLMResponse = {
  model: string;
  content: string;
}

export class OpenRouterService {
	private client: OpenRouter;
	private config: ModelConfig;

	constructor(configOverride?: ModelConfig) {
		this.config = configOverride ?? config;
		this.client = new OpenRouter({
			apiKey: config.apiKey,
			httpReferer: config.httpReferer,
			xTitle: config.xTitle,
		});
	}

	async generate(prompt: string): Promise<LLMResponse> {
		const response = await this.client.chat.send({
			models: this.config.models,
			messages: [
				{
					role: 'system',
					content: this.config.systemPrompt,
				},
				{
					role: 'user',
					content: prompt,
				},
			],
			stream: false,
			temperature: this.config.temperature,
			max_tokens: this.config.maxTokens,
			provider: this.config.provider as ChatGenerationParams['provider'],
		});
		const content = String(response.choices.at(0)?.message?.content) ?? '';
		console.log('escolha by', this.config.provider.sort.by);

    return {
      model: response.model,
      content,
    }
	}
}
