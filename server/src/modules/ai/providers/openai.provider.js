import { ChatCompletionsProvider } from "./chat-completions.provider.js";

export class OpenAIProvider extends ChatCompletionsProvider {
  constructor() {
    super({
      baseUrl: "https://api.openai.com/v1",
      defaultModel: "gpt-4o-mini",
    });
  }
}
