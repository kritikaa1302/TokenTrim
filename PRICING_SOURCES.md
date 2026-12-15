# PRICING_SOURCES

Checked for source discovery on 2026-12-15. Before entering any rate in the application, open the provider's official page, record the exact model ID and USD price per 1M input/output tokens, applicable cache and batch rates, eligibility notes, and the date checked. Recheck shortly before submission.

| Provider | Official source | Status |
|---|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing | Official pricing page located; capture model-specific standard, cached-input, and batch rates. |
| Anthropic | https://platform.claude.com/docs/en/about-claude/pricing | Official pricing page located; capture input/output, cache write/read, and batch rates. |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing | Verify current model tiers and context-cache/batch eligibility before adding rates. |
| Mistral | https://docs.mistral.ai/inference/pricing | Official pricing page located; capture current generalist model rates and applicable options. |
| DeepSeek | https://www.deepseek.com/en/platform/ | Official platform pricing page located; verify model IDs and time-dependent pricing conditions. |
| Hosted open-weight provider (Groq candidate) | https://console.groq.com/docs/pricing | Verify current hosted Llama model IDs and exact pricing before adding rates. |

## Data rules

- Store rates as USD per 1,000,000 tokens, with separate input and output values.
- Do not assume cache or batch support across providers or models.
- Store cache read/write rates separately where the provider distinguishes them.
- Record source URL, checked date, model ID, provider, and any eligibility/threshold notes beside every price.
- Never silently substitute a retired model alias with a newer model.
