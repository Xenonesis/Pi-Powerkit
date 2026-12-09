import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const API_KEY = process.env.TOKENROUTER_API_KEY;

export default function (pi: ExtensionAPI) {
  if (!API_KEY) {
    console.warn("[pi-tokenrouter] TOKENROUTER_API_KEY not set — provider not registered");
    return;
  }

  pi.registerProvider("tokenrouter", {
    name: "TokenRouter",
    baseUrl: "https://api.tokenrouter.com/v1",
    api: "openai-completions",
    apiKey: API_KEY,
    models: [
      {
        id: "deepseek/deepseek-v4.1-flash-1017-free",
        name: "DeepSeek V4.1 Flash 1017 (TokenRouter Free)",
        reasoning: true,
        input: ["text", "image"],
        contextWindow: 1048576,
        maxTokens: 384000,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
      },
    ],
  });

  console.log("[pi-tokenrouter] Registered 1 model (tokenrouter)");
}
