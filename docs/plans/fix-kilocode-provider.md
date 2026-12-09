# Fix: KiloCode Provider Not Showing Free Models

## Problem
`pi-kilocode` free models not displaying in `/model` list despite being installed.

## Root Cause
1. **Broken import**: `pi-kilocode` npm package (`v0.1.2`) imports from `@mariozechner/pi-coding-agent` (old package name), but current pi uses `@earendil-works/pi-coding-agent`. This import fails silently, so the extension never registers the `kilocode` provider.
2. **Settings removal**: The package was removed from `settings.json` during earlier cleanup (peer dep issues + slow startup).

## Kilo Code API Structure
- Public models endpoint: `https://api.kilo.ai/api/gateway/models` (no auth needed)
- Chat completions: `https://api.kilo.ai/api/openrouter` (OpenRouter-compatible, needs Bearer token)
- Auth: OAuth device code flow (token stored as `KILO_API_KEY` env var)

## Approach
Create a local extension `kilocode-provider.ts` that:
1. Fetches free models from the public API endpoint
2. Registers the `kilocode` provider with correct imports
3. Uses `KILO_API_KEY` env var for auth (user provides key or logs in via OAuth)
4. Falls back to cached models if fetch fails

## Files to Create/Modify

### New file: `~/.pi/agent/extensions/kilocode-provider.ts`
- Import `ExtensionAPI` from `@earendil-works/pi-coding-agent`
- Import `Type` from `typebox`
- Fetch models from `https://api.kilo.ai/api/gateway/models`
- Register provider `kilocode` with:
  - `baseUrl: "https://api.kilo.ai/api/openrouter"`
  - `api: "openai-completions"`
  - `apiKey: "KILO_API_KEY"` (env var pattern)
  - Cache models in `~/.pi/agent/cache/kilocode-models.json`

### Modified: `~/.pi/agent/settings.json`
- `pi-kilocode` npm package removed from packages list (it never worked)
- Local extension will provide the functionality

### Optional: `~/.bashrc`
- Add `KILO_API_KEY` env var if user has Kilo Code API key

## Free Models (13, live 0/0-priced from public API)
Refreshed 2026-12-09. The extension applies a fail-closed gate:
`Number(pricing.prompt) === 0 && Number(pricing.completion) === 0`.

1. `kilo-auto/free` (256K ctx)
2. `meta/muse-ember-1.1:free` (1M ctx, reasoning, 👁️ vision)
3. `recursive/flint-v1.1:free` (262K ctx, reasoning)
4. `scaledown/toolcall:free` (1M ctx)
5. `liquid/lfm-3-1.7b:free` (262K ctx, reasoning)
6. `particle-ai/particle-1:free` (1M ctx, reasoning, 👁️ vision)
7. `nvidia/nemotron-3.5-super-vl:free` (1M ctx, reasoning, 👁️ vision)
8. `nvidia/nemotron-3.5-lightning:free` (1M ctx, reasoning)
9. `nvidia/nemotron-3-ultra-550b-a55b:free` (1M ctx)
10. `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` (256K ctx, reasoning, 👁️ vision)
11. `google/gemma-4-31b-it:free` (262K ctx, reasoning, 👁️ vision)
12. `openrouter/free` (200K ctx, 👁️ vision)
13. `stealth/glyph-cluster` (256K ctx, reasoning)

Removed as stale/rotated out: `stepfun/step-3.7-flash:free`, `poolside/laguna-*`, `cohere/north-mini-code:free`,
`nvidia/nemotron-3.5-content-safety:free`, `openrouter/owl-alpha`, `nvidia/nemotron-3-super-120b-a12b:free`.

## Auth
`KILO_API_KEY` is a Kilo PAT (`kilo_pat_...`), set in `~/.bashrc` and mirrored into
`~/.pi/agent/auth.json`, `~/.pi-rust/models.json`, `~/.omp/agent/models.yml` and the
Copilot-style `chatLanguageModels.json` files. Repo configs keep `${env:KILO_API_KEY}` /
`process.env.KILO_API_KEY ?? ""` only — never a literal key.
The old JWT (`eyJhbGciOi...`) was rejected with `401 INVALID_TOKEN` on 2026-12-09 and was replaced.

## opencode-z best coding model (verification target)
`opencode-z/muse-ember-1.1-free` — 1,048,576 ctx / 270,000 out, reasoning + vision, cost 0.
It is the first active entry in opencode's `/api/model` catalogue and the strongest free
all-rounder exposed by the `opencode-z` bridge (which registers only `providerID === 'opencode'`
with `status === active`). `subq-savant-1.4-free` has 4M ctx but is `beta`, so the bridge excludes it.
`auto/best-coding` exists on provider `omniroute`, not through this bridge.

## Verification
1. `pi --list-models | grep ^kilocode` shows all 13 free models
2. Live call: `pi -p "Reply exactly KILO_OK" --provider kilocode --model kilo-auto/free` → `KILO_OK`
3. Cross-check with the best coding model from the opencode-z bridge:
   `pi -p "Reply exactly Z_OK" --provider opencode-z --model muse-ember-1.1-free` → `Z_OK`
