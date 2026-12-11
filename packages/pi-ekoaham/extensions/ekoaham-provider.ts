import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const API_KEY = process.env.EKOAAHAM_API_KEY;

export default function (pi: ExtensionAPI) {
  if (!API_KEY) {
    console.warn("[pi-ekoaham] EKOAAHAM_API_KEY not set — provider not registered");
    return;
  }

  pi.registerProvider("ekoaham", {
    name: "Ekoaham (ekoaham.com)",
    baseUrl: "https://ekoaham.com/v1",
    api: "openai-completions",
    apiKey: API_KEY,
    models: [
      {
        id: "claude-haiku-5-5",
        name: "Claude Haiku 5.5 (Ekoaham Free)",
        reasoning: true,
        input: ["text"],
        contextWindow: 1048576,
        maxTokens: 65536,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
      },
      {
        id: "claude-sonnet-4-6",
        name: "Claude Sonnet 4.6 (Ekoaham Free)",
        reasoning: true,
        input: ["text"],
        contextWindow: 1048576,
        maxTokens: 65536,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
      },
      {
        id: "claude-sonnet-5-5",
        name: "Claude Sonnet 5.5 (Ekoaham Free)",
        reasoning: true,
        input: ["text"],
        contextWindow: 1048576,
        maxTokens: 65536,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
      },
      {
        id: "claude-opus-4-6",
        name: "Claude Opus 4.6 (Ekoaham Free)",
        reasoning: true,
        input: ["text"],
        contextWindow: 1048576,
        maxTokens: 65536,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
      },
      {
        id: "claude-opus-5-5",
        name: "Claude Opus 5.5 (Ekoaham Free)",
        reasoning: true,
        input: ["text"],
        contextWindow: 1048576,
        maxTokens: 65536,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
      },
      {
        id: "claude-fable-5-2",
        name: "Claude Fable 5.2 (Ekoaham Free)",
        reasoning: true,
        input: ["text"],
        contextWindow: 1048576,
        maxTokens: 65536,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
      },
      {
        id: "gpt-6-luna",
        name: "GPT-6 Luna (Ekoaham Free)",
        reasoning: true,
        input: ["text"],
        contextWindow: 1048576,
        maxTokens: 65536,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
      },
    ],
  });

  console.log("[pi-ekoaham] Registered 7 free models");
}
