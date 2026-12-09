# pi-kilocode

Registers **KiloCode** provider in pi with **11 live-verified free models** that produce content output.

## Setup

1. Set your KiloCode API key:
   ```bash
   export KILO_API_KEY="your-key-here"
   ```

2. Add to `~/.pi/agent/settings.json`:
   ```json
   {
     "packages": ["git:github.com/Xenonesis/Pi-Powerkit.git/packages/pi-kilocode"]
   }
   ```

Or just copy `extensions/kilocode-provider.ts` to `~/.pi/agent/extensions/`.

## Models (live-pricing 0/0, checked 2026-12-09)

| Model | Context | Max Tokens | Reasoning | Vision |
|-------|---------|-----------|-----------|--------|
| `kilo-auto/free` | 256K | 33K | no | no |
| `meta/muse-ember-1.1:free` | 1.0M | 524K | yes | yes |
| `recursive/flint-v1.1:free` | 262K | 236K | yes | no |
| `scaledown/toolcall:free` | 1.0M | 900K | no | no |
| `liquid/lfm-3-1.7b:free` | 262K | 8K | yes | no |
| `particle-ai/particle-1:free` | 1.0M | 944K | yes | yes |
| `nvidia/nemotron-3.5-super-vl:free` | 1.0M | 131K | yes | yes |
| `nvidia/nemotron-3.5-lightning:free` | 1.0M | 66K | yes | no |
| `nvidia/nemotron-3-ultra-550b-a55b:free` | 1.0M | 66K | yes | no |
| `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | 256K | 66K | yes | yes |
| `google/gemma-4-31b-it:free` | 262K | 33K | yes | yes |
| `openrouter/free` | 200K | 66K | no | yes |
| `stealth/glyph-cluster` | 256K | 256K | yes | no |

> **Note:** KiloCode proxies through OpenRouter's free tier. Models may occasionally return reasoning-only responses. Retry if you get empty output.

## Excluded Models

- `google/lyria-3-pro-preview` / `google/lyria-3-clip-preview` — music generation, not chat
- `nvidia/nemotron-3.5-content-safety:free` — content safety classifier, no output
- `thinkingmachines/inkling-2-small:free` — gateway lists it but returns `403 not available in your region`
- `stepfun/step-5-preview-free`, `inclusionai/ling-3.1-flash` — deprecated / rotated out

## Rotated Out (previously listed, no longer served by the gateway)

- `reflection/beam-free`
- `xingchen-agi/xing4.0-29b-a4b:free`
- `stealth/space-bunny-alpha`
- `nvidia/nemotron-3-super-120b-a12b:free`
- `minimax/minimax-m3.1-flash:free`
- `poolside/laguna-s-2.1:free`, `poolside/laguna-xs-2.1:free`
- `inclusionai/ling-3.0-flash-sante:free`, `inclusionai/ling-3.0-flash-fin:free`
- `qwen/qwen3.8-27b:free`
- `thinkingmachines/inkling-small:free`
- `stepfun/step-3.7-flash:free`
- `liquid/lfm-2.5-2.6b:free` (renamed to `liquid/lfm-3-1.7b:free`)

## API Key

Set `KILO_API_KEY` environment variable. Get one at [kilo.ai](https://kilo.ai).
