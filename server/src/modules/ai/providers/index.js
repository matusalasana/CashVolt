import { AIConfigurationError } from "../ai.errors.js";
import { GeminiProvider } from "./gemini.provider.js";
import { OpenAIProvider } from "./openai.provider.js";

export const getAIProvider = () => {
  const providerName = process.env.AI_PROVIDER || "gemini";
  if (providerName === "openai") return new OpenAIProvider();
  if (providerName === "gemini") return new GeminiProvider();

  throw new AIConfigurationError(
    `Unsupported AI_PROVIDER: ${providerName}.`,
  );
};
