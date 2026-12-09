# pi-cline-free

2 live-verified Cline free models, registered as the `cline` provider in pi. TokenRouter is a separate package (`pi-tokenrouter`).

## Features

- **2 Cline free models** — from `/ai/cline/recommended-models` free list, checked 2026-12-09
- **Free** — no cost for any model
- **Verified** — only ids returned by the official free-models endpoint are registered

## Install

```bash
# Set your Cline API key
export CLINE_API_KEY="sk_..."

# Set TokenRouter API key (optional)
export TOKENROUTER_API_KEY="sk_..."

# Install extension
pi install git:github.com/<you>/pi-powerkit/tree/main/packages/pi-cline-free

# Restart pi, then /model to see providers
```

## Models

### Cline (2 live-verified, 2026-12-09)
- `cline-free/nemotron-3.5-super-vl`
- `nvidia/nemotron-3.5-lightning-free`

## Get API keys

- **Cline**: https://app.cline.bot/ (free tier available)

## License

MIT — see [LICENSE](../../LICENSE)