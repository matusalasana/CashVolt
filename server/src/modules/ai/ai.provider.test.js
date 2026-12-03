import assert from "node:assert/strict";
import test from "node:test";
import { AIConfigurationError, AIProviderError } from "./ai.errors.js";
import { chatIntentSchema } from "./ai.schemas.js";
import { parseProviderResponse } from "./ai.service.js";
import { OpenAIProvider } from "./providers/openai.provider.js";

const withEnvironment = async (values, callback) => {
  const previous = new Map(
    Object.keys(values).map((key) => [key, process.env[key]]),
  );
  for (const [key, value] of Object.entries(values)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }

  try {
    return await callback();
  } finally {
    for (const [key, value] of previous) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
};

test("provider reports missing API configuration without making a request", async () => {
  await withEnvironment(
    {
      AI_PROVIDER: "openai",
      OPENAI_API_KEY: undefined,
      AI_REQUEST_TIMEOUT_MS: undefined,
    },
    async () => {
      await assert.rejects(
        () => new OpenAIProvider().generateResponse("system", "question"),
        AIConfigurationError,
      );
    },
  );
});

test("provider rejects invalid timeout configuration", async () => {
  await withEnvironment(
    {
      AI_PROVIDER: "openai",
      OPENAI_API_KEY: "test-key-not-used",
      AI_REQUEST_TIMEOUT_MS: "50",
    },
    async () => {
      await assert.rejects(
        () => new OpenAIProvider().generateResponse("system", "question"),
        AIConfigurationError,
      );
    },
  );
});

test("provider failures are surfaced without forwarding provider response details", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response("sensitive provider error details", { status: 500 });

  try {
    await withEnvironment(
      {
        AI_PROVIDER: "openai",
        OPENAI_API_KEY: "test-key-not-used",
        AI_REQUEST_TIMEOUT_MS: "20000",
      },
      async () => {
        await assert.rejects(
          () => new OpenAIProvider().generateResponse("system", "question"),
          (error) =>
            error instanceof AIProviderError &&
            !error.message.includes("sensitive"),
        );
      },
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("provider credential rejection is reported as configuration failure", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response("unauthorized", { status: 401 });

  try {
    await withEnvironment(
      {
        AI_PROVIDER: "openai",
        OPENAI_API_KEY: "test-key-not-used",
        AI_REQUEST_TIMEOUT_MS: "20000",
      },
      async () => {
        await assert.rejects(
          () => new OpenAIProvider().generateResponse("system", "question"),
          AIConfigurationError,
        );
      },
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("malformed structured model output is rejected", async () => {
  await assert.rejects(
    () =>
      parseProviderResponse(
        { generateResponse: async () => "{not valid json" },
        "system",
        "question",
        chatIntentSchema,
      ),
    AIProviderError,
  );
});
