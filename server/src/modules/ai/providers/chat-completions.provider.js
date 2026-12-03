import { AIConfigurationError, AIProviderError } from "../ai.errors.js";

const DEFAULT_TIMEOUT_MS = 20_000;

const getTimeoutMs = () => {
  const rawTimeout = process.env.AI_REQUEST_TIMEOUT_MS;
  if (rawTimeout === undefined) return DEFAULT_TIMEOUT_MS;

  const timeoutMs = Number(rawTimeout);
  if (!Number.isInteger(timeoutMs) || timeoutMs < 1_000 || timeoutMs > 60_000) {
    throw new AIConfigurationError(
      "AI_REQUEST_TIMEOUT_MS must be between 1000 and 60000.",
    );
  }

  return timeoutMs;
};

export class ChatCompletionsProvider {
  constructor({ baseUrl, defaultModel, requestOptions = {} }) {
    this.baseUrl = baseUrl;
    this.defaultModel = defaultModel;
    this.requestOptions = requestOptions;
  }

  async generateResponse(systemPrompt, userPrompt) {
    const apiKey = process.env.AI_API_KEY;
    if (!apiKey) {
      throw new AIConfigurationError(
        "AI features require AI_API_KEY to be set on the server.",
      );
    }

    const timeoutMs = getTimeoutMs();
    let response;

    try {
      response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        signal: AbortSignal.timeout(timeoutMs),
        body: JSON.stringify({
          model: process.env.AI_MODEL || this.defaultModel,
          ...this.requestOptions,
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
        }),
      });
    } catch (error) {
      if (error.name === "TimeoutError" || error.name === "AbortError") {
        throw new AIProviderError("AI provider request timed out.", {
          statusCode: 504,
          code: "AI_PROVIDER_TIMEOUT",
        });
      }

      throw new AIProviderError();
    }

    if (response.status === 401 || response.status === 403) {
      throw new AIConfigurationError(
        "AI provider rejected its configured credentials.",
      );
    }

    if (response.status === 429) {
      throw new AIProviderError("AI provider usage limit reached.", {
        statusCode: 503,
        code: "AI_PROVIDER_LIMITED",
      });
    }

    if (response.status === 404) {
      throw new AIProviderError(
        "AI provider could not find the configured model. Set AI_MODEL to a model available to your provider.",
        { code: "AI_MODEL_NOT_FOUND" },
      );
    }

    if (!response.ok) {
      throw new AIProviderError(
        `AI provider returned an unsuccessful response (HTTP ${response.status}).`,
      );
    }

    let payload;
    try {
      payload = await response.json();
    } catch {
      throw new AIProviderError("AI provider returned invalid JSON.");
    }

    const content = payload?.choices?.[0]?.message?.content;
    if (typeof content !== "string" || content.length === 0) {
      throw new AIProviderError("AI provider returned an empty response.");
    }

    return content;
  }
}
