import { env } from "../../config/env.js";
import { AppError } from "../../shared/errors/AppError.js";

export type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

const OPENAI_URL = "https://api.openai.com/v1/chat/completions";
const ANTHROPIC_URL = "https://api.anthropic.com/v1/chat/completions";

function getApiKey(): string | undefined {
  if (env.AI_PROVIDER === "anthropic") {
    return env.ANTHROPIC_API_KEY;
  }

  return env.OPENAI_API_KEY;
}

function buildHeaders(): Record<string, string> {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new AppError(
      500,
      `Missing API key for AI provider ${env.AI_PROVIDER}. Configure ${
        env.AI_PROVIDER === "anthropic" ? "ANTHROPIC_API_KEY" : "OPENAI_API_KEY"
      } in the environment.`,
    );
  }

  return {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };
}

async function parseAiResponse(response: Response) {
  const text = await response.text();

  if (!response.ok) {
    throw new AppError(
      response.status,
      `AI provider error: ${response.status} ${response.statusText} - ${text}`,
    );
  }

  try {
    return JSON.parse(text);
  } catch (error) {
    throw new AppError(502, `Unable to parse AI provider response: ${error}`);
  }
}

async function callOpenAi(messages: ChatMessage[]) {
  const payload = {
    model: "gpt-3.5-turbo",
    messages,
    temperature: 0.2,
    max_tokens: 800,
  };

  const response = await fetch(OPENAI_URL, {
    method: "POST",
    headers: buildHeaders(),
    body: JSON.stringify(payload),
  });

  const data = await parseAiResponse(response) as { choices?: Array<{ message?: { content?: string } }> };
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new AppError(502, "AI provider returned an empty response");
  }

  return content;
}

async function callAnthropic(messages: ChatMessage[]) {
  const payload = {
    model: "claude-3.5",
    messages,
    temperature: 0.2,
    max_tokens_to_sample: 800,
  };

  const response = await fetch(ANTHROPIC_URL, {
    method: "POST",
    headers: buildHeaders(),
    body: JSON.stringify(payload),
  });

  const data = await parseAiResponse(response) as { completion?: string };
  const content = data.completion;

  if (!content) {
    throw new AppError(502, "AI provider returned an empty response");
  }

  return content;
}

export async function invokeAi(messages: ChatMessage[]) {
  if (env.AI_PROVIDER === "anthropic") {
    return callAnthropic(messages);
  }

  return callOpenAi(messages);
}
