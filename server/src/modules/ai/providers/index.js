import { AIConfigurationError } from "../ai.errors.js";
import { OpenAIProvider } from "./openai.provider.js";

export const getAIProvider = () => {
  const providerName = process.env.AI_PROVIDER || "openai";
  if (providerName === "openai") return new OpenAIProvider();

  throw new AIConfigurationError(
    `Unsupported AI_PROVIDER: ${providerName}.`,
  );
};
