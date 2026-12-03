import { ChatCompletionsProvider } from "./chat-completions.provider.js";

export class GeminiProvider extends ChatCompletionsProvider {
  constructor() {
    super({
      baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai",
      defaultModel: "gemini-3.5-flash-lite",
      requestOptions: {},
    });
  }
}
