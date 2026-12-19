# PRICING_SOURCES

**Last research review:** 2026-12-19  
**Currency:** USD  
**Pricing unit:** USD per 1 million tokens

## 1. Official provider sources

| Provider | Official pricing source | Documentation |
|---|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing | Standard, cached input, batch/flex and service-tier pricing |
| Anthropic | https://platform.claude.com/docs/en/about-claude/pricing | Standard input/output, cache reads/writes and Batch API |
| Google Gemini | https://cloud.google.com/model-garden/pricing | Standard, cached input, Flex/Batch and context thresholds |
| Mistral | https://docs.mistral.ai/inference/pricing | Standard, cached input and batch pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing/ | Model IDs, cache-hit pricing and peak/off-peak rates |
| Groq | https://console.groq.com/docs/pricing | Hosted model pricing |
| Groq Prompt Caching | https://console.groq.com/docs/prompt-caching | Cache eligibility, cache-hit discount and limitations |
| Groq Batch API | https://console.groq.com/docs/batch | Batch model eligibility and discount |

## 2. Pricing methodology

TokenTrim stores standard input and output prices separately.

All prices are represented per 1 million tokens.

The pricing catalogue may additionally contain:
- Cached-input pricing.
- Batch input pricing.
- Batch output pricing.
- Model-specific cache and batch capability flags.
- Pricing conditions and verification dates.

Only provider-documented discounts should be included in the optimization calculation.

## 3. Provider-specific assumptions

### OpenAI
- Standard input and output prices are used as the baseline.
- Cached-input rates are treated separately from standard input rates.
- Batch/Flex rates must be distinguished from standard pricing.
- Long-context and service-tier pricing can differ from standard short-context rates.
- Cache write costs and cache duration are not currently represented by the simplified cached-input field.

Official source: https://developers.openai.com/api/docs/pricing

### Anthropic
- Standard input and output prices are used as the baseline.
- Cache reads and cache writes have different prices.
- Cache writes can use different expiration periods.
- The current simplified catalogue represents cache-read pricing, not the complete cache lifecycle cost.
- Batch processing has separate discounted pricing.
- Long-context pricing thresholds must be considered.

Official source: https://platform.claude.com/docs/en/about-claude/pricing

### Google Gemini
- Pricing depends on model, region, context length and service tier.
- Cached-input pricing is separate from ordinary input pricing.
- Flex/Batch pricing must not be confused with standard pricing.
- Gemini 3.8 Flash has introductory global pricing through December 31, 2026.
- Its published standard rates are scheduled to change from January 1, 2027.
- Model Garden pricing should not automatically be treated as Gemini Developer API pricing.

Official source: https://cloud.google.com/model-garden/pricing

### Mistral
- Model-specific standard pricing is used.
- Cached-input pricing is included only where listed by the provider.
- Mistral Small 4 does not currently list cached-input pricing in the reviewed pricing table.
- Batch pricing must be enabled only for models and endpoints whose eligibility has been verified.
- Regional inference can have different pricing.

Official source: https://docs.mistral.ai/inference/pricing

### DeepSeek
- DeepSeek V4 Pro and DeepSeek Flash have time-dependent pricing.
- Peak and off-peak prices must not be treated as interchangeable.
- Cache-hit input prices are different from cache-miss input prices.
- The model ID `deepseek-flash` is used for DeepSeek V4.1 Flash.
- Off-peak pricing is used only when explicitly identified as an off-peak estimate.

Official source: https://api-docs.deepseek.com/quick_start/pricing/

### Groq
- Pricing applies to models hosted through Groq, not necessarily the same models hosted by other providers.
- Prompt caching is automatically managed for supported models.
- Cache savings apply only to successful cache hits.
- Batch processing is available only for listed models.
- Batch and prompt-cache discounts must not be stacked on the same tokens.

Official sources:
- https://console.groq.com/docs/pricing
- https://console.groq.com/docs/prompt-caching
- https://console.groq.com/docs/batch

## 4. Calculation assumptions and limitations

1. Baseline cost uses standard input and output rates.
2. Cached-input savings apply only to eligible repeated input tokens.
3. Batch savings apply only to eligible asynchronous workloads.
4. Batch and caching discounts are allocated to separate token portions in the current calculation.
5. Provider-specific cache-write charges are not yet included in the simplified calculation.
6. Peak/off-peak pricing is represented as a selected pricing scenario, not a time-aware billing forecast.
7. Long-context pricing, regional pricing, taxes, currency conversion, rate limits and negotiated enterprise discounts are not fully modelled.
8. Estimated savings are not guaranteed provider billing outcomes.
9. Meterline's 20% committed-capacity discount is a separate illustrative scenario, not a confirmed commercial quote.

## 5. Verification policy

Before adding or updating a model:

- Open the provider's official pricing page.
- Confirm the exact model ID.
- Confirm standard input and output prices.
- Check cached-input and batch rates independently.
- Check eligibility, context thresholds, region and time-based conditions.
- Record the exact source URL.
- Record the actual date the entry was checked.
- Do not mark unverified prices as verified.
- Never silently substitute a retired model alias with a newer model.

## 6. Known limitations requiring future improvements

- Separate cache-read and cache-write pricing.
- Model-specific long-context pricing tiers.
- Time-aware DeepSeek peak/off-peak estimates.
- Region-specific Google and Mistral pricing.
- Provider-specific batch eligibility and restrictions.
- Scheduled pricing refresh and verification.
- More granular provider billing and usage reconciliation.

**Disclaimer:** TokenTrim provides estimates based on publicly documented provider pricing and user-supplied workload assumptions. Actual charges can differ based on model versions, request configuration, usage, region, service tier and provider pricing changes.
