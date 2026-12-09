import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  const CLINE_API_KEY = process.env.CLINE_API_KEY;

  if (!CLINE_API_KEY) {
    console.warn("[pi-cline] CLINE_API_KEY not set — provider not registered");
    return;
  }

  pi.registerProvider("cline", {
    name: "Cline (Free Models)",
    baseUrl: "https://api.cline.bot/api/v1",
    apiKey: CLINE_API_KEY,
    api: "openai-completions",
    models: [
      {
        id: "cline-free/nemotron-3.5-super-vl",
        name: "Nemotron 3.5 Super VL (Cline Free)",
        reasoning: true,
        input: ["text", "image"],
        contextWindow: 1048576,
        maxTokens: 235929,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
      },
      {
        id: "nvidia/nemotron-3.5-lightning-free",
        name: "Nemotron 3.5 Lightning (Cline Free)",
        reasoning: true,
        input: ["text"],
        contextWindow: 1048576,
        maxTokens: 32768,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
      },
    ],
  });
}
