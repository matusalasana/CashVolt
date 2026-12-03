import { ChatCompletionsProvider } from "./chat-completions.provider.js";

export class GeminiProvider extends ChatCompletionsProvider {
  constructor() {
    super({
      baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai",
      defaultModel: "gemini-2.5-flash",
      requestOptions: {},
    });
  }
}
