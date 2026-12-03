export class AIConfigurationError extends Error {
  constructor(message = "AI provider is not configured.") {
    super(message);
    this.name = "AIConfigurationError";
    this.statusCode = 503;
    this.code = "AI_NOT_CONFIGURED";
  }
}

export class AIProviderError extends Error {
  constructor(
    message = "AI provider request failed.",
    { statusCode = 502, code = "AI_PROVIDER_ERROR" } = {},
  ) {
    super(message);
    this.name = "AIProviderError";
    this.statusCode = statusCode;
    this.code = code;
  }
}
