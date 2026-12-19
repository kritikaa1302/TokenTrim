# MODEL_TIERS

## 1. Purpose

TokenTrim groups language models into practical quality tiers to help users compare model costs and identify potential optimization opportunities.

Recommendations consider:
- User-selected quality requirements.
- Task type.
- Provider and model availability in the pricing catalogue.
- Estimated input and output token costs.
- Supported caching and batch capabilities.

## 2. Quality tiers

| Tier | Meaning | Intended use |
|---|---|---|
| Frontier | Highest-capability models for demanding workloads | Complex reasoning, critical outputs and difficult coding tasks |
| Balanced | Models intended to balance quality and cost | General chat, summarization, extraction and routine coding |
| Economy | Lower-cost models for simpler workloads | Classification, simple extraction and straightforward tasks |

These are application-level recommendation categories, not official provider rankings or independent benchmark results.

## 3. Supported providers

TokenTrim's current pricing catalogue includes:

| Provider | Catalogue entries |
|---|---:|
| OpenAI | 3 |
| Anthropic | 3 |
| Google Gemini | 3 |
| Mistral | 3 |
| DeepSeek | 2 |
| Groq | 3 |
| **Total** | **17** |

Model names, IDs, prices and capabilities must be checked against the relevant official provider documentation before production use.

## 4. Recommendation methodology

The recommendation engine considers:

1. The workload's task type.
2. The selected quality requirement.
3. The model's eligibility for the requested task.
4. Standard input and output pricing.
5. Eligible prompt-caching savings.
6. Eligible batch-processing savings.
7. Estimated monthly cost and savings.

A model should not be recommended solely because it has the lowest token price.

## 5. Pricing and optimization assumptions

- Standard input/output pricing is used for baseline cost.
- Prompt caching is applied only when supported by the selected model.
- Batch pricing is applied only to eligible models and workloads.
- Batch and cache discounts are not stacked on the same tokens.
- Meterline's 20% committed-capacity scenario is displayed separately.
- Results are estimates and are not guaranteed provider billing outcomes.

See `PRICING_SOURCES.md` for provider documentation and pricing assumptions.

## 6. Evidence and validation status

The following evidence should be maintained as the project develops:

| Evidence | Status |
|---|---|
| Provider pricing catalogue | Implemented; requires ongoing official-source verification |
| Quality-tier recommendation logic | Implemented; requires model-specific validation |
| Task-based filtering | Implemented; requires capability evidence |
| Cost comparison engine | Implemented; covered by automated tests |
| Caching and batch calculations | Implemented; subject to provider eligibility |
| Independent model benchmarks | Not yet established |
| Customer preference validation | Not yet established |

## 7. Known limitations

- Quality tiers are heuristic classifications, not benchmark rankings.
- Model performance can vary by task and prompt.
- Provider pricing and model availability can change.
- Context length and regional pricing may affect actual costs.
- Cache-write costs are not fully represented in the simplified calculation.
- Actual production billing may differ from estimates.

## 8. Future improvements

- Add independently sourced model benchmark comparisons.
- Add task-specific quality evaluations.
- Validate recommendation quality with real workload samples.
- Introduce automatic pricing refresh and model availability checks.
- Track actual versus estimated token costs.
- Collect customer feedback to improve recommendation accuracy.
