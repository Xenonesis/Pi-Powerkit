# pi-ekoaham

Registers **Ekoaham** (ekoaham.com) provider in pi with **7 models** on the
OpenAI-compatible `/v1` endpoint.

## Setup

1. Set your Ekoaham API key:

   ```bash
   export EKOAAHAM_API_KEY="your-key-here"
   ```

2. Add the package to `~/.pi/agent/settings.json`:

   ```json
   {
     "packages": ["git:github.com/Xenonesis/Pi-Powerkit.git/packages/pi-ekoaham"]
   }
   ```

Or just copy `extensions/ekoaham-provider.ts` to `~/.pi/agent/extensions/`.

## Models

| Model | Context | Max Tokens | Input | Notes |
|-------|---------|-----------|-------|-------|
| `claude-haiku-5-5` | 1M | 64K | text | Claude Haiku 5.5 |
| `claude-sonnet-4-6` | 1M | 64K | text | Claude Sonnet 4.6 |
| `claude-sonnet-5-5` | 1M | 64K | text | Claude Sonnet 5.5 |
| `claude-opus-4-6` | 1M | 64K | text | Claude Opus 4.6 |
| `claude-opus-5-5` | 1M | 64K | text | Claude Opus 5.5 |
| `claude-fable-5-2` | 1M | 64K | text | Claude Fable 5.2 |
| `gpt-6-luna` | 1M | 64K | text | GPT-6 Luna |

All entries report cost `0/0`; the gateway exposes `/v1/models` without pricing
data, so verify quotas on your dashboard before assuming free.

## Verification

```bash
pi --list-models | grep '^ekoaham'
pi -p 'Reply exactly EKO_OK' --provider ekoaham --model claude-sonnet-5-5
omp --model='ekoaham/claude-haiku-5-5' -p 'Reply exactly OMP_EKO_OK'
```

## API Key

Set `EKOAAHAM_API_KEY` environment variable. Get one at
[ekoaham.com](https://ekoaham.com).
