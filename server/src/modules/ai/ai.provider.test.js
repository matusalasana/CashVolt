import assert from "node:assert/strict";
import test from "node:test";
import { AIConfigurationError, AIProviderError } from "./ai.errors.js";
import { chatIntentSchema } from "./ai.schemas.js";
import { parseProviderResponse } from "./ai.service.js";
import { getAIProvider } from "./providers/index.js";
import { GeminiProvider } from "./providers/gemini.provider.js";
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
      AI_API_KEY: undefined,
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
      AI_API_KEY: "test-key-not-used",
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
        AI_API_KEY: "test-key-not-used",
        AI_REQUEST_TIMEOUT_MS: "20000",
      },
      async () => {
        await assert.rejects(
          () => new OpenAIProvider().generateResponse("system", "question"),
          (error) =>
            error instanceof AIProviderError &&
            !error.message.includes("sensitive") &&
            error.message.includes("HTTP 500"),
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
        AI_API_KEY: "test-key-not-used",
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

test("provider maps 403 credentials and 429 limits to their expected errors", async () => {
  const originalFetch = globalThis.fetch;
  try {
    await withEnvironment(
      {
        AI_API_KEY: "test-key-not-used",
        AI_REQUEST_TIMEOUT_MS: "20000",
      },
      async () => {
        for (const status of [403, 429]) {
          globalThis.fetch = async () => new Response("provider error", { status });
          await assert.rejects(
            () => new OpenAIProvider().generateResponse("system", "question"),
            status === 403 ? AIConfigurationError : AIProviderError,
          );
        }
      },
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Gemini provider uses Google's endpoint, default model, and JSON output", async () => {
  const originalFetch = globalThis.fetch;
  let request;
  globalThis.fetch = async (url, options) => {
    request = { url, options };
    return new Response(
      JSON.stringify({ choices: [{ message: { content: '{"intent":"unsupported"}' } }] }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  };

  try {
    await withEnvironment(
      {
        AI_PROVIDER: "gemini",
        AI_API_KEY: "test-key-not-used",
        AI_MODEL: undefined,
        AI_REQUEST_TIMEOUT_MS: "20000",
      },
      async () => {
        const provider = getAIProvider();
        assert.ok(provider instanceof GeminiProvider);
        const content = await provider.generateResponse("system", "question");
        const body = JSON.parse(request.options.body);

        assert.equal(
          request.url,
          "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
        );
        assert.equal(request.options.headers.Authorization, "Bearer test-key-not-used");
        assert.equal(body.model, "gemini-3.5-flash-lite");
        assert.equal("temperature" in body, false);
        assert.equal("max_completion_tokens" in body, false);
        assert.deepEqual(body.response_format, { type: "json_object" });
        assert.equal(content, '{"intent":"unsupported"}');
      },
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("provider explains when Gemini cannot find the configured model", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response("not found", { status: 404 });

  try {
    await withEnvironment(
      {
        AI_PROVIDER: "gemini",
        AI_API_KEY: "test-key-not-used",
        AI_MODEL: undefined,
        AI_REQUEST_TIMEOUT_MS: "20000",
      },
      async () => {
        await assert.rejects(
          () => getAIProvider().generateResponse("system", "question"),
          (error) =>
            error instanceof AIProviderError &&
            error.code === "AI_MODEL_NOT_FOUND" &&
            error.message.includes("AI_MODEL"),
        );
      },
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("provider maps timeouts and invalid provider JSON to provider errors", async () => {
  const originalFetch = globalThis.fetch;
  try {
    await withEnvironment(
      {
        AI_API_KEY: "test-key-not-used",
        AI_REQUEST_TIMEOUT_MS: "20000",
      },
      async () => {
        globalThis.fetch = async () => {
          throw new DOMException("request timed out", "TimeoutError");
        };
        await assert.rejects(
          () => new OpenAIProvider().generateResponse("system", "question"),
          (error) =>
            error instanceof AIProviderError &&
            error.code === "AI_PROVIDER_TIMEOUT",
        );

        globalThis.fetch = async () => new Response("not JSON", { status: 200 });
        await assert.rejects(
          () => new OpenAIProvider().generateResponse("system", "question"),
          AIProviderError,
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
